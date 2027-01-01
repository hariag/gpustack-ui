export default {
  'nim.profile': 'NIM profile (optional)',
  'nim.profileHint':
    'Auto-detected by default. Use an ID or name from list-model-profiles for this image.',
  'nim.invalidProfile': 'Enter a valid NIM profile ID or name.',
  'nim.memoryPercent': 'GPU memory (%)',
  'nim.memoryHint': 'Blank uses the image default.',
  'nim.invalidMemory':
    'Use a whole percentage from 1 to 100 with automatic vLLM configuration.',
  'nim.wrongOwner':
    'The recipe and cluster belong to different organizations. Switch to the cluster organization to select or publish a recipe.',
  'nim.invalidImage':
    'Pin a NIM image by tag or SHA-256 digest. The latest tag is not allowed.',
  'nim.invalidRecipe':
    'Check the recipe organization, engine, status and digest.',
  'nim.invalidModel':
    'Enter owner/repository or an absolute local model directory.',
  'nim.invalidRevision': 'Enter the full 40-digit hexadecimal commit ID.',
  'nim.invalidFile': 'Choose a non-empty UTF-8 YAML file up to 1 MiB.',
  'nim.incompatible':
    'Preflight failed. Check the model and cluster configuration.',
  'nim.capacity':
    'Insufficient capacity for all replicas. Adjust resources or cluster.',
  'nim.stale':
    'Configuration or organization changed. Refresh and check again.',
  'nim.upload': 'Upload YAML',
  'nim.remoteURL': 'Public YAML file URL (HTTPS)',
  'nim.remoteHint':
    'Use a public direct link, a commit-pinned raw Git file or an NGC download URL. Omit tokens.',
  'nim.newVersion': 'Save new version',
  'nim.add': 'New NIM recipe',
  'nim.publish': 'Publish version',
  'nim.check': 'Validate recipe',
  'nim.versionInfo': 'Version details',
  'nim.version': 'Recipe version',
  'nim.engine': 'Inference engine',
  'nim.description': 'Description',
  'nim.yaml': 'Recipe file',
  'nim.validated':
    'Validated. Check SHA-256. Publishing and deployment are separate steps.',
  'nim.local': 'Local model directory',
  'nim.dedicated': 'Model-specific NIM',
  'nim.review': 'Review NIM deployment',
  'nim.deploy': 'Deploy NVIDIA NIM',
  'nim.checkDeployment': 'Run preflight',
  'nim.runtime': 'Instance and image',
  'nim.noCluster': 'No ready clusters. Check the clusters and workers.',
  'nim.invalidName':
    'Use letters, numbers, dots, underscores or hyphens. Start and end with a letter or number.',
  'nim.cluster': 'Cluster',
  'nim.mirrorHint':
    'An authorized private mirror can be used. Keep the engine and version.',
  'nim.distributionHint':
    'For HTTP 451, confirm access and enter the full image reference provided by your distributor.',
  'nim.distributors': 'NVIDIA distributors in China',
  'nim.image': 'NIM image reference',
  'nim.checkpoint': 'Model weights',
  'nim.source': 'Weight source',
  'nim.repository': 'Model repository ID',
  'nim.localHint': 'Workers must be able to read this absolute path.',
  'nim.revision': 'Weight commit ID (optional)',
  'nim.revisionHint':
    'Download the entire repository. Leave blank for the default revision.',
  'nim.dedicatedHint':
    'The image uses its own configuration. Match the model and precision. Startup may still require NVIDIA services.',
  'nim.recipe': 'NIM recipe',
  'nim.mode': 'Configuration',
  'nim.auto': 'Image defaults',
  'nim.library': 'Published version',
  'nim.temporary': 'Temporary YAML',
  'nim.temporaryHint': 'Preflight saves a private snapshot for deployment.',
  'nim.requires': 'Required base image · ',
  'nim.noRecipe': 'No published recipes for this engine.',
  'nim.scheduling': 'Resources and service',
  'nim.category': 'Model type',
  'nim.unsupportedCategory': 'Select a type supported by this image · ',
  'nim.devices': 'GPU selection',
  'nim.automatic': 'Automatic scheduling',
  'nim.deviceHint':
    'Leave empty for automatic placement. Each replica needs the same number of GPUs on one worker. Available memory is a scheduling estimate.',
  'nim.deviceError':
    'GPU list unavailable. Automatic placement is still available.',
  'nim.invalidDevices':
    'Select distinct CUDA devices evenly divisible among replicas, with each replica on one worker.',
  'nim.chooseCategory': 'Choose the model type based on your weights.',
  'nim.replicas': 'Replicas',
  'nim.route': 'Create model route',
  'nim.noRoute': 'No model route',
  'nim.ready': 'Preflight passed',
  'nim.verification':
    'Submitting allocates resources. Verify the image pull, weight loading, readiness and first inference after deployment.',
  'nim.unpinned': 'Default revision, unpinned',
  'nim.notEstimated':
    'No placement preview returned. The scheduler determines allocation.',
  'nim.noPermission': 'Organization administrator access required.',
  'nim.status': 'Status',
  'nim.disabled': 'Disabled',
  'nim.published': 'Published',
  'nim.created': 'Published at',
  'nim.actions': 'Actions',
  'nim.enableHint': 'Allow this version for new deployments?',
  'nim.disableHint': 'Disable this version for new deployments?',
  'nim.search': 'Search name, version, engine or hash',
  'nim.snapshotHint':
    'Published versions are read-only. Save changes as a new version.',
  'nim.publishSuccess': 'Recipe version published. No deployment created.',
  'nim.submitted': 'Deployment submitted. Track it in Deployments.'
};
