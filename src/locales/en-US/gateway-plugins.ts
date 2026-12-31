export default {
  'tf.policy.input_limit': 'Input length',
  'tf.policy.input_limit.hint':
    'Block text and search requests above the configured character limit.',
  'tf.policy.keyword_block': 'Blocked terms',
  'tf.policy.keyword_block.hint':
    'Reject matching input text, tool arguments and search results.',
  'tf.policy.pii_mask': 'Personal data masking',
  'tf.policy.pii_mask.hint':
    'Mask email addresses or mainland Chinese mobile numbers in text. Sensitive searches remain restricted.',
  'tf.policy.output_limit': 'Output token limit',
  'tf.policy.output_limit.hint':
    'Cap requested generation length without increasing smaller limits.',
  'tf.policy.temperature': 'Temperature limit',
  'tf.policy.temperature.hint':
    'Limit explicit temperature values. Keep the model default if omitted.',
  'tf.policy.mcp_read_only': 'Read-only tools',
  'tf.policy.mcp_read_only.hint':
    'Keep an explicit read-only policy for reviewed tools. Disabling this rule does not enable writes.',
  'tf.policy.mcp_tool_block': 'Disabled tools',
  'tf.policy.mcp_tool_block.hint':
    'Hide tools from discovery and reject calls even when clients cache tool names.',
  'tf.policy.mcp_result_limit': 'Tool result size',
  'tf.policy.mcp_result_limit.hint':
    'Reject oversized search results. The platform hard limit is 64 KiB.',
  'tf.policy.tokens': 'Output tokens',
  'tf.policy.maximum': 'Maximum temperature',
  'tf.policy.characters': 'Characters',
  'tf.policy.kilobytes': 'Size (KiB)',
  'tf.policy.words': 'Blocked items',
  'tf.policy.email': 'Email addresses',
  'tf.policy.phone': 'Mainland China mobile numbers',
  'tf.policy.mcp': 'MCP tools',
  'tf.policy.model': 'Inference',
  'tf.policy.shared': 'Inference and MCP',
  'tf.policy.all': 'All policies',
  'tf.policy.history': 'Version history',
  'tf.policy.allow': 'Allowed',
  'tf.policy.denyTools': 'Hidden tools',
  'tf.policy.published': 'Version published',
  'tf.policy.invalid': 'Check parameters and refresh the current version.',
  'tf.policy.enabled': 'Enable policy',
  'tf.policy.cancel': 'Cancel',
  'tf.policy.preview': 'Preview',
  'tf.policy.publish': 'Publish',
  'tf.policy.confirm': 'Publish for all applicable requests?',
  'tf.policy.platform': 'Platform-wide',
  'tf.policy.floor': 'The platform remains read-only.',
  'tf.policy.synthetic': 'Preview sample',
  'tf.policy.safeSample':
    'Use synthetic text. Preview does not call any model or service.',
  'tf.policy.before': 'Current',
  'tf.policy.after': 'Proposed',
  'tf.policy.refresh': 'Refresh',
  'tf.policy.failed': 'Could not load policies. Refresh to retry.',
  'tf.policy.guard': 'Baseline protection is always active',
  'tf.policy.guardHint':
    'Workspace isolation, authorization, outbound controls and tool auditing remain active.',
  'tf.policy.active': 'Active policies',
  'tf.policy.version': 'Current version',
  'tf.policy.noHistory': 'No published policies',
  'tf.policy.actor': 'Publisher',
  'tf.policy.restore': 'Restore',
  'tf.policy.confirmRestore':
    'Publish the selected configuration as a new version? Grants will stay unchanged.',
  'tf.policy.current': 'Current',
  'tf.policy.reset': 'Restore defaults',
  'tf.policy.on': 'Active',
  'tf.policy.off': 'Inactive',
  'tf.policy.template': 'Built-in template',
  'tf.policy.configure': 'Configure',
  'tf.policy.coverage':
    'Applies to native text inference and authorized MCP calls. Direct proxy traffic and client-local tools are outside this scope.'
};
