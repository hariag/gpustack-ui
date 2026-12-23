export default {
  'workspace.protectedPlayground.title': 'Protected CPU Playground',
  'workspace.protectedPlayground.boundary':
    'Private review only. One text request at a time. No streaming, GPU execution or production routing.',
  'workspace.protectedPlayground.model': 'Enrolled model',
  'workspace.protectedPlayground.prompt': 'Your message',
  'workspace.protectedPlayground.send': 'Run once',
  'workspace.protectedPlayground.stopWaiting': 'Stop waiting',
  'workspace.protectedPlayground.reply': 'Response',
  'workspace.protectedPlayground.emptyReply': 'The model returned no text.',
  'workspace.protectedPlayground.limited':
    'Daily organization token quota reached.',
  'workspace.protectedPlayground.unconfirmed':
    'Execution was not confirmed. It may still have run; the app will not retry.',
  'workspace.protectedPlayground.loading': 'Checking protected catalog…',
  'workspace.protectedPlayground.unavailable':
    'Protected review is unavailable or access changed.',
  'workspace.protectedPlayground.noModel':
    'No enrolled and connected model for this organization.',
  'workspace.modelConfigReview.scope':
    'This review only saves a model configuration in the current organization.',
  'workspace.modelConfigReview.create': 'New model configuration',
  'workspace.modelConfigReview.refresh': 'Refresh deployments',
  'workspace.modelConfigReview.uncertain':
    'The server did not confirm the result. Refresh deployments and check for the saved name before trying again.',
  'workspace.modelConfigReview.saved': 'Configuration saved with zero replicas',
  'workspace.modelConfigReview.save': 'Save configuration',
  'workspace.modelConfigReview.review': 'Zero-replica configuration review',
  'workspace.modelConfigReview.noStart':
    'Saving does not start a model, reserve GPUs or create a model route.',
  'workspace.modelConfigReview.nameRule':
    'Enter a valid model name (up to 63 characters).',
  'workspace.modelConfigReview.cluster': 'Cluster owned by this organization',
  'workspace.modelConfigReview.reloadClusters': 'Reload owned clusters',
  'workspace.modelConfigReview.noEngine':
    'No supported configured inference backend is available for this cluster.',
  'workspace.modelConfigReview.version': 'Engine version',
  'workspace.modelConfigReview.defaultVersion': 'Use the backend default',
  'workspace.modelConfigReview.conflict':
    'The name, cluster, engine or access changed. Verify the current selection before submitting again.',
  'workspace.modelConfigReview.error':
    'Could not verify the current scope or its backend catalog.',
  'workspace.modelConfigReview.invalid':
    'Check the model name, repository, cluster and engine before saving.',
  'workspace.resources.clusters': 'Visible clusters',
  'workspace.resources.manageableClusters': 'Clusters you can manage',
  'workspace.resources.models': 'Models',
  'workspace.resources.callableModels': 'Models you can call',
  'workspace.resources.deployments': 'Workspace deployments',
  'workspace.resources.clustersNote':
    'Visible clusters include owned and shared resources. Visibility alone does not give permission to manage them.',
  'workspace.resources.manageableClustersNote':
    'The server lists clusters you can manage in this workspace. This table does not change resources.',
  'workspace.resources.callableModelsNote':
    'Model access grants allow requests, not deployment management.',
  'workspace.resources.deploymentsNote':
    'This inventory contains deployments owned by the selected workspace. Ownership does not establish your permission to change them.',
  'workspace.resources.name': 'Name',
  'workspace.resources.relation': 'Relationship',
  'workspace.resources.owned': 'Owned by this workspace',
  'workspace.resources.accessOnly': 'Shared access only',
  'workspace.resources.visible': 'Visible; owner not reported',
  'workspace.resources.managementScope': 'Management scope verified',
  'workspace.resources.callable': 'Callable',
  'workspace.resources.refresh': 'Refresh',
  'workspace.resources.unavailable': 'The resource list could not be verified.',
  'workspace.resources.retry': 'Retry',
  'workspace.resources.empty': 'No resources to show.',
  'workspace.ledger.usage': 'Workspace usage',
  'workspace.ledger.overview': 'Overview',
  'workspace.ledger.mine': 'My requests',
  'workspace.ledger.organization': 'Organization usage details',
  'workspace.ledger.mineNote':
    "Personal activity in the selected workspace. It does not include other members' requests.",
  'workspace.ledger.orgNote':
    'Requests attributed to this organization as consumer, across its members. These are usage records, not billing or quotas.',
  'workspace.ledger.time': 'Time',
  'workspace.ledger.model': 'Model',
  'workspace.ledger.status': 'HTTP status',
  'workspace.ledger.tokens': 'Tokens',
  'workspace.ledger.images': 'Images',
  'workspace.ledger.requests': 'Requests',
  'workspace.ledger.refresh': 'Refresh',
  'workspace.ledger.unavailable': 'Usage records could not be verified.',
  'workspace.ledger.retry': 'Retry',
  'workspace.ledger.empty': 'No requests recorded in this date range.',
  'workspace.ownerWrite.editDescription': 'Edit description',
  'workspace.ownerWrite.descriptionOnly':
    'Only the description changes. Key permissions, expiry, and the key value stay the same.',
  'workspace.ownerWrite.descriptionField': 'Description',
  'workspace.ownerWrite.descriptionLimit': 'Use 512 characters or fewer.',
  'workspace.ownerWrite.descriptionChanged':
    'This key changed or moved. Refresh the key list before editing again.',
  'workspace.ownerWrite.actions': 'Actions',
  'workspace.ownerWrite.promote': 'Make owner',
  'workspace.ownerWrite.remove': 'Remove member',
  'workspace.ownerWrite.revoke': 'Revoke key',
  'workspace.ownerWrite.confirmPromotion':
    'This person will gain management permissions in this organization. Continue?',
  'workspace.ownerWrite.conflict':
    'This action conflicts with the current organization state. For member removal, review their organization keys, or refresh the roster and retry.',
  'workspace.ownerWrite.denied':
    'The organization or target could not be verified, or you no longer have permission. Refresh and retry.',
  'workspace.ownerWrite.failed':
    'The result could not be verified. Refresh the page before retrying.',
  'workspace.ownerWrite.reviewKeys': 'Review organization API keys',
  'workspace.switch': 'Workspace',
  'workspace.choose': 'Select a workspace',
  'workspace.personal': 'Personal',
  'workspace.platform': 'Platform (all organizations)',
  'workspace.keys': 'API keys',
  'workspace.keysScope':
    'Key metadata for the selected workspace. Secret values are not displayed.',
  'workspace.unavailable': 'Workspace data could not be verified.',
  'workspace.retry': 'Retry',
  'workspace.emptyKeys': 'No API keys in this workspace.',
  'workspace.removed':
    'The saved workspace is no longer available. Select an available workspace.',
  'workspace.unsupported':
    'This page does not yet support the selected workspace.',
  'workspace.noFallback': 'No data was loaded from other workspaces.',
  'workspace.workbench': 'Organization workbench',
  'workspace.logout': 'Log out',
  'workspace.myModels': 'My Models',
  'workspace.myModelsNote':
    'Read-only preview: first 50 model names you can access here, including shared models.',
  'workspace.loadingModels': 'Loading models for this workspace…',
  'workspace.emptyModels': 'No models are visible in this workspace.',
  'workspace.visibleClusters': 'Visible Clusters',
  'workspace.visibleClustersNote':
    'Read-only preview: first 50 clusters this workspace can access. Visibility does not grant management rights.',
  'workspace.loadingClusters': 'Loading clusters for this workspace…',
  'workspace.emptyClusters': 'No clusters are visible in this workspace.',
  'workspace.clusterOwned': 'Owned by this workspace',
  'workspace.clusterShared': 'Access only',
  'workspace.clusterVisibleOnly': 'Visible; ownership not reported',
  'workspace.usageNav': 'Token Usage',
  'workspace.selfUsage': 'My Token Usage',
  'workspace.selfUsageNote':
    'Read-only: tokens recorded for your account in this workspace. This is not billing or quota.',
  'workspace.selfUsageDates':
    'Calendar dates: {start} to {end}. Records use the server’s reporting timezone.',
  'workspace.loadingUsage': 'Loading your token usage…',
  'workspace.emptyUsage': 'No token usage is recorded for these dates.',
  'workspace.usageToken_input': 'Input tokens',
  'workspace.usageToken_output': 'Output tokens',
  'workspace.usageToken_total': 'Total tokens',
  'workspace.refreshWorkspaces': 'Refresh workspaces',
  'workspace.qualifying': 'Verifying your current workspaces…',
  'workspace.sessionChanged':
    'Your sign-in could not be verified here. Reload this tab to continue.',
  'workspace.deploymentsNav': 'Deployments',
  'workspace.deploymentSummary': 'Deployment Summary',
  'workspace.deploymentSummaryNote':
    'Read-only preview: first 50 deployments owned by this organization. Replica counts are not a health check.',
  'workspace.deploymentLoading': 'Loading this organization’s deployments…',
  'workspace.deploymentEmpty': 'No deployments belong to this organization.',
  'workspace.deploymentNotReported': 'Not reported',
  'workspace.deploymentBackend': 'Backend: {value}',
  'workspace.deploymentDesired': 'Desired replicas: {value}',
  'workspace.deploymentReady': 'Ready replicas: {value}',
  'workspace.playgroundLabNav': 'Workspace playground',
  'workspace.playgroundLabTitle': 'Workspace playground (isolated preview)',
  'workspace.playgroundLabAbout':
    'Use only models authorized for this organization. This preview does not write billing records.',
  'workspace.playgroundLabModels': 'Load authorized models',
  'workspace.playgroundLabCancel': 'Cancel waiting',
  'workspace.playgroundLabDenied':
    'This session or organization access is no longer valid. Refresh workspaces before trying again.',
  'workspace.playgroundLabUnavailable':
    'The preview service is unavailable. No other workspace or endpoint was used.',
  'workspace.playgroundLabEmpty':
    'This organization has no authorized preview models.',
  'workspace.playgroundLabModel': 'Model',
  'workspace.playgroundLabModelRequired': 'Select a model.',
  'workspace.playgroundLabPrompt': 'Prompt',
  'workspace.playgroundLabPromptRequired': 'Enter a prompt.',
  'workspace.playgroundLabSend': 'Send',
  'workspace.playgroundLabAnswer': 'Answer',
  'workspace.playgroundLabUsage':
    'Input: {input} tokens. Output: {output} tokens.',
  'workspace.playgroundLabSending': 'Waiting for the complete answer.',
  'workspace.playgroundLabCheckSubmission': 'Check last request',
  'workspace.playgroundLabRecoveryAbout':
    'Checking only looks up the status; it never sends the request again. Sending starts a new run. Stopping the wait does not cancel the run.',
  'workspace.playgroundLabCheckingSubmission': 'Checking the last request…',
  'workspace.playgroundLabEngineConfirmed':
    'The model finished. The previous answer cannot be recovered.',
  'workspace.playgroundLabUnconfirmed':
    'Execution could not be confirmed. The request has not been sent again.',
  'workspace.playgroundLabNoSubmission':
    'This tab has no recent request to check for this workspace.',
  'workspace.playgroundLabStatusUnavailable':
    'Status is unavailable. The request may have expired; it has not been sent again.',
  'workspace.playgroundLabStorageUnavailable':
    'This browser could not save a recovery reference. The request was not sent to the model.',
  'workspace.playgroundLabNewSubmission': 'Send a new request',
  'workspace.playgroundLabStopWaiting': 'Stop waiting'
};
