import {
  parseStrictYamlMapping,
  StrictYamlParseMessages,
  YamlParseError
} from '@/utils/yaml';
import jsYaml from 'js-yaml';
import { mapValues, omit, pick } from 'lodash';
import { isAlias, isMap, isNode, isScalar, parseDocument } from 'yaml';
import type { FormData, ListItem, VersionConfigs } from './types';

export function normalizeCommonParameters(parameters: string[]): string[];
export function normalizeCommonParameters(
  parameters?: string[] | null
): string[] | null | undefined;
export function normalizeCommonParameters(
  parameters?: string[] | null
): string[] | null | undefined {
  if (!parameters) return parameters;
  return parameters.map((item) => item.trim());
}

export function normalizeHealthCheckPath(value?: string | null): string | null {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
}

export function shiftCollapseKeysOnRemove(
  keys: Set<number | string>,
  removedIndex: number
): Set<number | string> {
  const next = new Set<number | string>();
  for (const key of keys) {
    if (typeof key === 'number') {
      if (key === removedIndex) continue;
      next.add(key > removedIndex ? key - 1 : key);
    } else {
      next.add(key);
    }
  }
  return next;
}

export const newBackendVersion = (): VersionConfigs => ({
  version_no: '',
  image_name: '',
  run_command: '',
  entrypoint: '',
  is_default: false,
  env: {}
});

export const backendVersionFields = (value?: Partial<VersionConfigs>) =>
  pick(value, [
    'image_name',
    'run_command',
    'custom_framework',
    'entrypoint',
    'env'
  ]);

export const commonParameterHints = (parameters?: string[] | null) =>
  (parameters || []).map((parameter) => ({
    label: parameter,
    value: parameter
  }));

// Editable defaults follow the version row when its name changes. Catalog
// versions only appear in the read-only version map and the default selector.
export const backendDefaultVersion = (
  versions: VersionConfigs[] | undefined,
  selectedVersion: string | undefined,
  catalogVersions: Record<string, VersionConfigs> | undefined
) => {
  const editableDefault = versions?.find((version) => version.is_default);
  if (editableDefault?.version_no) return editableDefault.version_no;
  return selectedVersion &&
    catalogVersions &&
    Object.hasOwn(catalogVersions, selectedVersion)
    ? selectedVersion
    : '';
};

const EXPORT_TOP_LEVEL_FIELDS = [
  'backend_name',
  'backend_family',
  'description',
  'default_version',
  'is_built_in',
  'default_backend_param',
  'parameter_format',
  'common_parameters',
  'default_run_command',
  'default_entrypoint',
  'default_env',
  'health_check_path',
  'version_configs',
  'built_in_version_configs',
  'framework_index_map'
] as const;

const BUILT_IN_VERSION_EXPORT_FIELDS = [
  'image_name',
  'run_command',
  'entrypoint',
  'custom_framework',
  'built_in_frameworks',
  'env'
] as const;

export const buildBackendUpdatePayload = (
  values: FormData,
  currentData?: ListItem
) => {
  const isBuiltIn = currentData?.backend_source === 'built_in';
  const omitFields = isBuiltIn
    ? ['built_in_version_configs', 'default_version']
    : ['built_in_version_configs'];

  const defaultEntrypoint =
    values.default_entrypoint !== undefined
      ? values.default_entrypoint
      : isBuiltIn
        ? currentData?.default_entrypoint
        : undefined;

  const defaultRunCommand =
    values.default_run_command !== undefined
      ? values.default_run_command
      : isBuiltIn
        ? currentData?.default_run_command
        : undefined;

  const healthCheckPath =
    values.health_check_path !== undefined
      ? normalizeHealthCheckPath(values.health_check_path)
      : isBuiltIn
        ? currentData?.health_check_path
        : normalizeHealthCheckPath(values.health_check_path);

  return {
    built_in_version_configs: currentData?.built_in_version_configs,
    ...omit(values, omitFields),
    ...(defaultEntrypoint !== undefined
      ? { default_entrypoint: defaultEntrypoint }
      : {}),
    ...(defaultRunCommand !== undefined
      ? { default_run_command: defaultRunCommand }
      : {}),
    ...(healthCheckPath !== undefined
      ? { health_check_path: healthCheckPath }
      : {})
  };
};

export const buildBackendUpdateYamlObject = (
  jsonData: Record<string, any>,
  currentData?: ListItem
): Record<string, any> => {
  const isBuiltIn = currentData?.backend_source === 'built_in';
  return {
    ...jsonData,
    backend_name: currentData?.backend_name,
    ...(isBuiltIn ? { default_version: currentData?.default_version } : {}),
    built_in_version_configs: currentData?.built_in_version_configs
  };
};

export interface BackendYamlFormMessages extends StrictYamlParseMessages {
  unquotedDate?: string;
  numericVersionName?: string;
}

const DEFAULT_UNQUOTED_DATE_MESSAGE =
  'Unquoted date values are not supported when switching to Form mode. Put dates in quotes if they are meant to be text.';
const DEFAULT_NUMERIC_VERSION_NAME_MESSAGE =
  'Numeric version names must be enclosed in quotes (for example, "24.10").';

/**
 * Parse backend YAML for switching from YAML mode to Form mode.
 *
 * Rejects unquoted YAML dates (valid or invalid, which js-yaml converts into
 * Date objects and rolls over) and unquoted numeric version names (such as
 * `24.10` or `1e3`, which js-yaml normalizes to `24.1` or `1000`), while
 * preserving quoted strings unchanged.
 */
export const parseBackendYamlForForm = (
  input: string | undefined,
  messages: BackendYamlFormMessages = {}
): Record<string, any> => {
  let hasUnquotedDate = false;
  const parsed = parseStrictYamlMapping(input, {
    allowEmpty: false,
    messages,
    listener: (event, state) => {
      if (event === 'close' && state.result instanceof Date) {
        hasUnquotedDate = true;
      }
    }
  });

  // js-yaml stringifies numeric mapping keys when it constructs an object.
  // Inspect the scalar nodes instead, which retain their types in either
  // block or flow syntax (the listener's nesting differs for flow roots).
  const doc = parseDocument(input ?? '');
  if (doc.errors.length || !isMap(doc.contents)) {
    const reason = 'expected a YAML mapping';
    throw new YamlParseError(
      'syntax',
      messages.invalidSyntax?.(reason) ?? `Invalid YAML: ${reason}`
    );
  }
  let hasNumericVersionName = typeof parsed.default_version === 'number';
  for (const pair of doc.contents.items) {
    const key = isAlias(pair.key) ? pair.key.resolve(doc) : pair.key;
    if (
      !isScalar(key) ||
      (key.value !== 'version_configs' &&
        key.value !== 'built_in_version_configs')
    ) {
      continue;
    }
    const value = isAlias(pair.value) ? pair.value.resolve(doc) : pair.value;
    if (isMap(value)) {
      hasNumericVersionName ||= value.items.some(({ key }) => {
        const resolved = isAlias(key) ? key.resolve(doc) : key;
        return isScalar(resolved) && typeof resolved.value === 'number';
      });
    }
  }

  if (hasUnquotedDate) {
    throw new YamlParseError(
      'unquotedDate',
      messages.unquotedDate ?? DEFAULT_UNQUOTED_DATE_MESSAGE
    );
  }

  if (hasNumericVersionName) {
    throw new YamlParseError(
      'numericVersionName',
      messages.numericVersionName ?? DEFAULT_NUMERIC_VERSION_NAME_MESSAGE
    );
  }

  return parsed;
};

/**
 * Inject server-required immutable fields (`backend_name`,
 * `built_in_version_configs`, and `default_version` for built-in backends)
 * into edited YAML text without parsing and re-serializing the user's fields.
 *
 * Keeping the user's edited text verbatim ensures the server validates the
 * exact values entered (for example, rejecting unquoted invalid dates or
 * numeric version names instead of silently converting them in the browser).
 */
export const buildBackendUpdateYamlContent = (
  content: string,
  currentData?: ListItem
): string => {
  const isBuiltIn = currentData?.backend_source === 'built_in';
  const injectedFields: Partial<
    Pick<
      ListItem,
      'backend_name' | 'default_version' | 'built_in_version_configs'
    >
  > = {};

  if (currentData?.backend_name !== undefined) {
    injectedFields.backend_name = currentData.backend_name;
  }
  if (isBuiltIn && currentData?.default_version !== undefined) {
    injectedFields.default_version = currentData.default_version;
  }
  if (currentData?.built_in_version_configs !== undefined) {
    injectedFields.built_in_version_configs =
      currentData.built_in_version_configs;
  }

  if (Object.keys(injectedFields).length === 0) {
    return content;
  }

  // Use source ranges, not reserialization of the document: even valid YAML
  // scalars such as dates or numeric-looking versions must reach the server
  // in their original spelling. The second parser is only a source locator.
  parseStrictYamlMapping(content, { allowEmpty: true });
  const doc = parseDocument(content, { keepSourceTokens: true });
  const root = doc.contents;
  if (doc.errors.length || !isMap(root) || !root.range || !root.srcToken) {
    throw new YamlParseError('syntax', 'Invalid YAML: expected a mapping');
  }

  const newline = content.includes('\r\n') ? '\r\n' : '\n';
  const fields = JSON.parse(JSON.stringify(injectedFields)) as Record<
    string,
    unknown
  >;
  const edits: Array<{ start: number; end: number; text: string }> = [];

  // Replace immutable pairs already present in either flow or block syntax.
  // Source ranges also cover explicit keys (? key / : value); comments and
  // other pairs outside these ranges remain byte-for-byte unchanged.
  for (const pair of root.items) {
    if (
      !isScalar(pair.key) ||
      typeof pair.key.value !== 'string' ||
      !Object.hasOwn(fields, pair.key.value) ||
      !pair.key.range
    ) {
      continue;
    }

    const key = pair.key.value;
    const token = pair.srcToken;
    const explicit = token?.start.find((t) => t.type === 'explicit-key-ind');
    const start = explicit?.offset ?? pair.key.range[0];
    const separator = token?.sep?.find((t) => t.type === 'map-value-ind');
    const valueRange = isNode(pair.value) ? pair.value.range : undefined;
    const end = Math.max(
      pair.key.range[1],
      valueRange?.[1] ?? 0,
      separator ? separator.offset + separator.source.length : 0
    );
    const oldText = content.slice(start, end);
    const tail =
      !root.flow && oldText.endsWith('\n')
        ? newline
        : content[end] === '#'
          ? ' '
          : '';
    edits.push({
      start,
      end,
      text: `${key}: ${JSON.stringify(fields[key])}${tail}`
    });
    delete fields[key];
  }

  if (Object.keys(fields).length) {
    if (root.srcToken.type === 'flow-collection') {
      const close = root.srcToken.end.find((t) => t.type === 'flow-map-end');
      if (!close) {
        throw new YamlParseError(
          'syntax',
          'Invalid YAML: unclosed flow mapping'
        );
      }
      const trailingComma =
        root.srcToken.items.at(-1)?.start.some((t) => t.type === 'comma') &&
        !root.srcToken.items.at(-1)?.key;
      const separator = root.items.length && !trailingComma ? ', ' : '';
      edits.push({
        start: close.offset,
        end: close.offset,
        text: separator + JSON.stringify(fields).slice(1, -1)
      });
    } else {
      const end = root.range[1];
      const indent = ' '.repeat(root.srcToken.indent);
      const dumped = jsYaml
        .dump(fields)
        .trimEnd()
        .split('\n')
        .map((line: string) => (line ? indent + line : line))
        .join(newline);
      const prefix =
        end > 0 && !content.slice(0, end).endsWith('\n') ? newline : '';
      edits.push({ start: end, end, text: prefix + dumped + newline });
    }
  }

  let updated = content;
  for (const edit of edits.sort((a, b) => b.start - a.start)) {
    updated =
      updated.slice(0, edit.start) + edit.text + updated.slice(edit.end);
  }

  // This also guards unusual syntax such as unresolved aliases after an
  // immutable value was replaced. Never submit a malformed generated payload.
  parseStrictYamlMapping(updated, { allowEmpty: false });
  return updated;
};

export const buildBackendExportData = (item: ListItem) => {
  const data = pick(structuredClone(item), EXPORT_TOP_LEVEL_FIELDS) as Record<
    string,
    any
  >;

  if (data.backend_family == null) {
    delete data.backend_family;
  }

  if (data.version_configs && typeof data.version_configs === 'object') {
    data.version_configs = mapValues(data.version_configs, (v: any) =>
      backendVersionFields(v)
    );
  }

  if (
    data.built_in_version_configs &&
    typeof data.built_in_version_configs === 'object'
  ) {
    data.built_in_version_configs = mapValues(
      data.built_in_version_configs,
      (v: any) => pick(v, BUILT_IN_VERSION_EXPORT_FIELDS)
    );
  }

  return data;
};
