export default {
  'catalog.hub.hfMirror': 'Hugging Face mirror',
  'catalog.hub.hfMirrorHint':
    'Downloads complete public repositories and pins the commit at deployment. Mirror requests never include access tokens. GGUF and single-file deployments are unavailable.',
  'catalog.hub.hfMirrorFiles': 'Mirror unsupported',
  'catalog.hub.hfMirrorFilesHint':
    'The mirror requires a full repository. To deploy GGUF or another single file, turn off HF_ENDPOINT in the model catalog and select the model and file again.',
  'catalog.hub.hfMirrorRevisionError': 'Cannot pin the repository version',
  'catalog.hub.hfMirrorRevisionHint':
    'The mirror did not return a valid commit. Retry or turn off HF_ENDPOINT in the model catalog to use the platform default.',
  'catalog.hub.hfMirrorScope':
    'Only for your account and current organization in this browser. Turn off to use platform settings.',
  'catalog.hub.hfMirrorWriteError':
    'Could not save the mirror setting. Check your login and browser storage permissions.',
  'catalog.hub.builtinSources': 'Configure built-in model sources',
  'catalog.hub.chooseVersion': 'Specify version',
  'catalog.hub.notSupported': 'Unsupported',
  'catalog.hub.versionHint':
    'Enter a published tag or SHA256 digest. This image requires a fixed version and cannot use latest.',
  'catalog.hub.versionInput': 'Image tag or sha256:…',
  'catalog.hub.badVersion':
    'Enter a fixed tag or sha256: followed by 64 lowercase hexadecimal digits.',
  'catalog.hub.unsupportedFamily':
    'Only the standard vLLM and SGLang Model-Free NIM images are supported. This family cannot be deployed.',
  'catalog.hub.invalidReference':
    'Unsupported image repository path or version format. Check the original reference.',
  'catalog.hub.domestic': 'China mirror',
  'catalog.hub.unclassified': 'Unclassified',
  'catalog.hub.lockRevision': 'Pin repository revision',
  'catalog.hub.lockImpact':
    'Download the entire repository at this commit. Each replica runs on one node. Cross-node inference is turned off. Multiple roles, prefill/decode separation, LoRA and speculative decoding are unsupported.',
  'catalog.hub.lockConflict':
    'Pinning requires the entire repository. Disable multiple roles, prefill/decode separation, LoRA and speculative decoding, or turn off pinning.',
  'catalog.hub.reservedRevision':
    'Remove TOKENFLASH_SOURCE_REVISION from the environment. Use the revision switch to pin a commit.',
  'catalog.hub.loaded': 'Loaded {count} results',
  'catalog.hub.builtin': 'Built-in',
  'catalog.hub.visit': 'Visit {name}',
  'catalog.hub.searchImage': 'Image name or reference',
  'catalog.hub.searchRepo': 'Model name or repository ID',
  'catalog.hub.images': 'NVIDIA NIM images · nvcr.io',
  'catalog.hub.emptyImages':
    'No NVIDIA NIM images are available in this catalog.',
  'catalog.hub.emptyRepo': 'No models are available from this source.',
  'catalog.hub.copyImage': 'Copy reference',
  'catalog.hub.copyRepo': 'Copy repository ID',
  'catalog.hub.image': 'Runtime image',
  'catalog.hub.details': 'Model details',
  'catalog.hub.imageDetails': 'Image details',
  'catalog.hub.author': 'Publisher',
  'catalog.hub.tags': 'Tags',
  'catalog.hub.categories': 'Task types',
  'catalog.hub.license': 'License',
  'catalog.hub.updated': 'Last updated',
  'catalog.hub.downloads': 'Downloads',
  'catalog.hub.notes': 'Deployment notes',
  'catalog.hub.unavailable':
    'Missing repository ID or full image reference. Refresh the catalog and retry.',
  'catalog.hub.mismatch':
    'The deployment source or file changed. Select it again in the catalog.',
  'catalog.hub.detailError':
    'Unable to load details. Retry or refresh the catalog.',
  'catalog.hub.platformRecipes': 'Platform recipes',
  'catalog.hub.nimRecipes': 'NIM recipes'
};
