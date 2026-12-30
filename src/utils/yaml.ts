import jsYaml from 'js-yaml';
import _ from 'lodash';

export type YamlParseErrorCode =
  | 'syntax'
  | 'notMapping'
  | 'empty'
  | 'unquotedDate'
  | 'numericVersionName';

export class YamlParseError extends Error {
  readonly code: YamlParseErrorCode;

  constructor(code: YamlParseErrorCode, message: string) {
    super(message);
    this.name = 'YamlParseError';
    this.code = code;
  }
}

export interface StrictYamlParseMessages {
  invalidSyntax?: (reason: string) => string;
  notMapping?: string;
  empty?: string;
}

export interface YamlMessageFormatter {
  locale?: string;
  formatMessage: (
    descriptor: { id: string },
    values?: Record<string, any>
  ) => string;
}

const yamlReasonIds = new Map<string, string>([
  ['duplicated mapping key', 'duplicate'],
  ['bad indentation of a mapping entry', 'indent'],
  ['bad indentation of a sequence entry', 'indent'],
  ['missing indentation for block scalar', 'indent'],
  ['tab characters must not be used in indentation', 'tab'],
  ['unexpected end of the stream within a flow collection', 'bracket'],
  ['unexpected end of the stream within a single quoted scalar', 'quote'],
  ['unexpected end of the stream within a double quoted scalar', 'quote'],
  ['unexpected end of the document within a single quoted scalar', 'quote'],
  ['unexpected end of the document within a double quoted scalar', 'quote'],
  ['can not read an implicit mapping pair; a colon is missed', 'separator'],
  [
    'a whitespace character is expected after the key-value separator within a block mapping',
    'separator'
  ],
  ['missed comma between flow collection entries', 'comma'],
  ['end of the stream or a document separator is expected', 'trailing'],
  ['unidentified alias', 'alias'],
  ['unknown tag', 'tag'],
  ['undeclared tag handle', 'tag'],
  ['unknown escape sequence', 'escape'],
  ['expected a YAML mapping', 'mapping'],
  ['invalid YAML syntax', 'syntax']
]);

// Only use the sanitized diagnostic supplied by formatYamlSyntaxError.
// The editor text and the parser's source excerpt must stay out of translations.
const localizeYamlDetail = (intl: YamlMessageFormatter, detail: string) => {
  const end = / \(line (\d+), column (\d+)\)$/.exec(detail);
  const reason = end ? detail.slice(0, end.index) : detail;
  const key = yamlReasonIds.get(reason);
  const text = key
    ? intl.formatMessage({ id: `common.yaml.issue.${key}` })
    : reason;
  if (!end) return text;
  // Keep the parser's original English coordinates in English diagnostics.
  if (!intl.locale || intl.locale.startsWith('en')) return text + end[0];
  return intl.formatMessage(
    { id: 'common.yaml.issue.location' },
    { reason: text, line: end[1], column: end[2] }
  );
};

export const getYamlParseMessages = (
  intl: YamlMessageFormatter
): StrictYamlParseMessages => ({
  invalidSyntax: (reason: string) =>
    intl.formatMessage(
      { id: 'common.yaml.error.invalidSyntax' },
      { reason: localizeYamlDetail(intl, reason) }
    ),
  notMapping: intl.formatMessage({ id: 'common.yaml.error.notMapping' }),
  empty: intl.formatMessage({ id: 'common.yaml.error.empty' })
});

export interface StrictYamlParseOptions {
  allowEmpty?: boolean;
  messages?: StrictYamlParseMessages;
  listener?: (event: 'open' | 'close', state: any) => void;
}

const DEFAULT_NOT_MAPPING_MESSAGE =
  'YAML content must be a mapping of key-value pairs, not a single value or a list.';
const DEFAULT_EMPTY_MESSAGE = 'YAML content cannot be empty.';

/**
 * Strip user-supplied alias, tag, tag-handle, and tag-prefix names from
 * js-yaml's `reason` so configuration values or secrets cannot leak into
 * validation errors.
 */
export const sanitizeYamlErrorReason = (reason: string): string => {
  return reason
    .replace(/^unidentified alias "[\s\S]*"$/, 'unidentified alias')
    .replace(/^unknown tag !<[\s\S]*>$/, 'unknown tag')
    .replace(
      /^cannot resolve a node with !<[\s\S]*> explicit tag$/,
      'cannot resolve a node with explicit tag'
    )
    .replace(
      /^unacceptable node kind for !<[\s\S]*> tag;/,
      'unacceptable node kind for tag;'
    )
    .replace(/^undeclared tag handle "[\s\S]*"$/, 'undeclared tag handle')
    .replace(
      /^there is a previously declared suffix for "[\s\S]*" tag handle$/,
      'there is a previously declared suffix for tag handle'
    )
    .replace(/^tag prefix is malformed:[\s\S]*$/, 'tag prefix is malformed')
    .replace(
      /^tag name cannot contain such characters:[\s\S]*$/,
      'tag name cannot contain such characters'
    )
    .replace(/^tag name is malformed:[\s\S]*$/, 'tag name is malformed')
    .replace(/!<[^>]*>/g, 'tag')
    .trim();
};

/**
 * Build a safe YAML syntax error description from js-yaml's `reason`, line,
 * and column without using `error.message` (which includes lines of the YAML
 * source snippet).
 */
export const formatYamlSyntaxError = (error: unknown): string => {
  const err = error as {
    reason?: unknown;
    mark?: { line?: unknown; column?: unknown };
  };

  if (typeof err?.reason === 'string' && err.reason.trim()) {
    const reason = sanitizeYamlErrorReason(err.reason.trim());
    if (
      typeof err.mark?.line === 'number' &&
      typeof err.mark?.column === 'number'
    ) {
      return `${reason} (line ${err.mark.line + 1}, column ${err.mark.column + 1})`;
    }
    return reason;
  }

  return 'invalid YAML syntax';
};

/**
 * Strictly parse a YAML mapping document.
 *
 * Parses the untrimmed source text so js-yaml line and column numbers match
 * the editor. Throws `YamlParseError` on syntax errors, non-mapping documents
 * (scalars, lists, dates), and — unless `allowEmpty` is true — empty or
 * comment-only documents.
 */
export const parseStrictYamlMapping = (
  input: string | undefined,
  options: StrictYamlParseOptions = {}
): Record<string, any> => {
  const { allowEmpty = false, messages, listener } = options;
  const source = input ?? '';

  if (!source.trim()) {
    if (allowEmpty) return {};
    throw new YamlParseError('empty', messages?.empty ?? DEFAULT_EMPTY_MESSAGE);
  }

  let parsed: unknown;
  try {
    parsed = jsYaml.load(source, listener ? { listener } : undefined);
  } catch (error) {
    const reason = formatYamlSyntaxError(error);
    throw new YamlParseError(
      'syntax',
      messages?.invalidSyntax
        ? messages.invalidSyntax(reason)
        : `Invalid YAML: ${reason}`
    );
  }

  if (parsed === undefined) {
    if (allowEmpty) return {};
    throw new YamlParseError('empty', messages?.empty ?? DEFAULT_EMPTY_MESSAGE);
  }

  if (parsed === null) {
    const isCommentOrMarkerOnly = source.split(/\r?\n/).every((line) => {
      const trimmed = line.trim();
      return (
        !trimmed ||
        trimmed.startsWith('#') ||
        /^---(?:\s+#.*)?$/.test(trimmed) ||
        /^\.\.\.(?:\s+#.*)?$/.test(trimmed)
      );
    });
    if (isCommentOrMarkerOnly) {
      if (allowEmpty) return {};
      throw new YamlParseError(
        'empty',
        messages?.empty ?? DEFAULT_EMPTY_MESSAGE
      );
    }
    throw new YamlParseError(
      'notMapping',
      messages?.notMapping ?? DEFAULT_NOT_MAPPING_MESSAGE
    );
  }

  if (!_.isPlainObject(parsed)) {
    throw new YamlParseError(
      'notMapping',
      messages?.notMapping ?? DEFAULT_NOT_MAPPING_MESSAGE
    );
  }

  const mapping = parsed as Record<string, any>;
  if (!allowEmpty && Object.keys(mapping).length === 0) {
    throw new YamlParseError('empty', messages?.empty ?? DEFAULT_EMPTY_MESSAGE);
  }

  return mapping;
};
