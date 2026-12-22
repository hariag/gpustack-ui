export default {
  'workspace.ownerWrite.editDescription': '编辑说明',
  'workspace.ownerWrite.descriptionOnly':
    '只修改说明。密钥权限、有效期和密钥值不变。',
  'workspace.ownerWrite.descriptionField': '说明',
  'workspace.ownerWrite.descriptionLimit': '最多输入 512 个字符。',
  'workspace.ownerWrite.descriptionChanged':
    '该密钥已变化或不在当前页。请刷新列表后再编辑。',
  'workspace.ownerWrite.actions': '操作',
  'workspace.ownerWrite.promote': '设为所有者',
  'workspace.ownerWrite.remove': '移除成员',
  'workspace.ownerWrite.revoke': '撤销密钥',
  'workspace.ownerWrite.confirmPromotion':
    '此成员将获得本组织的管理权限。是否继续？',
  'workspace.ownerWrite.conflict':
    '此操作与组织当前状态冲突。移除成员时，请先检查其在本组织的 API 密钥，或者刷新成员名单后重试。',
  'workspace.ownerWrite.denied':
    '无法核验组织或操作对象，或你已无权操作。请刷新后重试。',
  'workspace.ownerWrite.failed': '无法核验操作结果。请先刷新页面再重试。',
  'workspace.ownerWrite.reviewKeys': '查看本组织的 API 密钥',
  'workspace.switch': '工作空间',
  'workspace.choose': '选择工作空间',
  'workspace.personal': '个人',
  'workspace.platform': '平台（全部组织）',
  'workspace.keys': 'API 密钥',
  'workspace.keysScope': '仅显示当前工作区的密钥信息，不显示密钥值。',
  'workspace.unavailable': '无法验证工作空间数据。',
  'workspace.retry': '重试',
  'workspace.emptyKeys': '当前空间没有 API 密钥。',
  'workspace.removed': '已保存的工作空间不可用，请重新选择。',
  'workspace.unsupported': '此页面尚未接入当前工作空间。',
  'workspace.noFallback': '没有从其他工作空间加载数据。',
  'workspace.workbench': '组织工作台',
  'workspace.logout': '退出登录',
  'workspace.myModels': '我的模型',
  'workspace.myModelsNote':
    '只读预览：显示当前空间可访问的前 50 个模型名称，包括共享模型。',
  'workspace.loadingModels': '正在加载当前工作空间的模型…',
  'workspace.emptyModels': '当前工作空间没有可访问的模型。',
  'workspace.visibleClusters': '可见集群',
  'workspace.visibleClustersNote':
    '只读预览：显示当前工作空间可访问的前 50 个集群。可见不代表拥有管理权限。',
  'workspace.loadingClusters': '正在加载当前工作空间的集群…',
  'workspace.emptyClusters': '当前工作空间没有可访问的集群。',
  'workspace.clusterOwned': '归当前空间所有',
  'workspace.clusterShared': '仅可访问',
  'workspace.clusterVisibleOnly': '可访问，归属未返回',
  'workspace.selfUsage': '我的 Token 用量',
  'workspace.selfUsageNote':
    '只读：当前工作空间中记在你名下的 Token 用量。不代表账单或配额。',
  'workspace.selfUsageDates':
    '查询日期：{start} 至 {end}。用量按服务端统计时区归集。',
  'workspace.loadingUsage': '正在加载你的 Token 用量…',
  'workspace.emptyUsage': '这些日期没有已记录的 Token 用量。',
  'workspace.usageToken_input': '输入 Token',
  'workspace.usageToken_output': '输出 Token',
  'workspace.usageToken_total': 'Token 总量',
  'workspace.refreshWorkspaces': '刷新工作空间',
  'workspace.qualifying': '正在验证当前可用的工作空间…',
  'workspace.sessionChanged':
    '此标签页无法验证你的登录身份。请重新加载此页再继续。',
  'workspace.deploymentsNav': '模型部署',
  'workspace.deploymentSummary': '部署摘要',
  'workspace.deploymentSummaryNote':
    '只读预览：显示归当前组织所有的前 50 个部署。副本数不等同于健康检查。',
  'workspace.deploymentLoading': '正在加载当前组织的部署…',
  'workspace.deploymentEmpty': '当前组织没有部署。',
  'workspace.deploymentNotReported': '未报告',
  'workspace.deploymentBackend': '后端：{value}',
  'workspace.deploymentDesired': '期望副本数：{value}',
  'workspace.deploymentReady': '就绪副本数：{value}',
  'workspace.playgroundLabNav': '组织试验场',
  'workspace.playgroundLabTitle': '组织试验场（隔离预览）',
  'workspace.playgroundLabAbout':
    '只使用本组织获准的模型。本预览不写入计费记录。',
  'workspace.playgroundLabModels': '加载已授权模型',
  'workspace.playgroundLabCancel': '取消等待',
  'workspace.playgroundLabDenied': '会话或组织权限已失效，请刷新工作区后重试。',
  'workspace.playgroundLabUnavailable':
    '预览服务不可用，未改用其他组织或接口。',
  'workspace.playgroundLabEmpty': '本组织没有获准用于预览的模型。',
  'workspace.playgroundLabModel': '模型',
  'workspace.playgroundLabModelRequired': '请选择模型。',
  'workspace.playgroundLabPrompt': '提示词',
  'workspace.playgroundLabPromptRequired': '请输入提示词。',
  'workspace.playgroundLabSend': '发送',
  'workspace.playgroundLabAnswer': '回答',
  'workspace.playgroundLabUsage':
    '输入 {input} 个 Token，输出 {output} 个 Token。',
  'workspace.playgroundLabSending': '正在等待完整回答。',
  'workspace.playgroundLabCheckSubmission': '检查上次请求',
  'workspace.playgroundLabRecoveryAbout':
    '检查只查询状态，不会重发。再次发送会启动一次新推理；停止等待不会取消服务端推理。',
  'workspace.playgroundLabCheckingSubmission': '正在查询上次请求…',
  'workspace.playgroundLabEngineConfirmed': '模型已完成，无法恢复原回复。',
  'workspace.playgroundLabUnconfirmed': '执行情况未确认，未重新发送。',
  'workspace.playgroundLabNoSubmission':
    '此标签页没有当前工作空间的近期请求可查。',
  'workspace.playgroundLabStatusUnavailable':
    '无法查询状态，请求可能已过期。没有重新发送。',
  'workspace.playgroundLabStorageUnavailable':
    '浏览器无法保存恢复标识，未向模型发送请求。',
  'workspace.playgroundLabNewSubmission': '发送新请求',
  'workspace.playgroundLabStopWaiting': '停止等待'
};
