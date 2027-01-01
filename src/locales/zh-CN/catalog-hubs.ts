export default {
  'catalog.hub.hfMirror': 'Hugging Face 镜像',
  'catalog.hub.hfMirrorHint':
    '仅下载公开模型的完整仓库，部署时自动锁定版本。镜像请求不携带访问令牌。暂不支持 GGUF 和单文件部署。',
  'catalog.hub.hfMirrorFiles': '镜像不支持',
  'catalog.hub.hfMirrorFilesHint':
    '镜像仅支持整仓部署。如需部署 GGUF 或其他单个文件，请在模型目录关闭 HF_ENDPOINT，再重新选择模型和文件。',
  'catalog.hub.hfMirrorRevisionError': '无法锁定仓库版本',
  'catalog.hub.hfMirrorRevisionHint':
    '镜像未返回可用的提交版本。请重试，或在模型目录关闭 HF_ENDPOINT 后使用平台默认来源。',
  'catalog.hub.hfMirrorScope':
    '仅对当前浏览器中的本人和当前组织生效。关闭后沿用平台配置。',
  'catalog.hub.hfMirrorWriteError':
    '无法保存镜像设置，请检查登录状态和浏览器存储权限。',
  'catalog.hub.builtinSources': '配置内置模型库来源',
  'catalog.hub.chooseVersion': '指定版本',
  'catalog.hub.notSupported': '暂不支持',
  'catalog.hub.versionHint':
    '此镜像需要固定版本。请填写已发布的标签或 SHA256 摘要，不能使用 latest。',
  'catalog.hub.versionInput': '镜像标签或 sha256:…',
  'catalog.hub.badVersion':
    '请输入有效的固定标签或 sha256: 后跟 64 位小写十六进制字符。',
  'catalog.hub.unsupportedFamily':
    '当前只支持 vLLM 和 SGLang 的标准 Model-Free NIM 镜像。此镜像系列暂不支持部署。',
  'catalog.hub.invalidReference':
    '镜像仓库路径或版本格式不受支持。请核对原始地址。',
  'catalog.hub.domestic': '国内源',
  'catalog.hub.unclassified': '待识别',
  'catalog.hub.lockRevision': '锁定仓库版本',
  'catalog.hub.lockImpact':
    '锁定后将下载此提交的完整仓库。每个副本限单节点运行，自动关闭跨节点推理，不支持多角色、预填充与解码分离、LoRA 和推测解码。',
  'catalog.hub.lockConflict':
    '当前配置与版本锁定冲突。请使用整仓部署，关闭多角色、预填充与解码分离、LoRA 和推测解码，或取消锁定。',
  'catalog.hub.reservedRevision':
    '请移除环境变量 TOKENFLASH_SOURCE_REVISION。仓库版本只能通过“锁定仓库版本”设置。',
  'catalog.hub.loaded': '已加载 {count} 条',
  'catalog.hub.builtin': '系统内置',
  'catalog.hub.visit': '前往 {name}',
  'catalog.hub.searchImage': '镜像名称或地址',
  'catalog.hub.searchRepo': '模型名称或仓库 ID',
  'catalog.hub.images': 'NVIDIA NIM 镜像 · nvcr.io',
  'catalog.hub.emptyImages': '当前目录没有可用的 NVIDIA NIM 镜像。',
  'catalog.hub.emptyRepo': '当前来源暂无可用模型。',
  'catalog.hub.copyImage': '复制地址',
  'catalog.hub.copyRepo': '复制仓库 ID',
  'catalog.hub.image': '运行镜像',
  'catalog.hub.details': '模型详情',
  'catalog.hub.imageDetails': '镜像详情',
  'catalog.hub.author': '发布者',
  'catalog.hub.tags': '标签',
  'catalog.hub.categories': '任务类型',
  'catalog.hub.license': '许可证',
  'catalog.hub.updated': '更新时间',
  'catalog.hub.downloads': '下载量',
  'catalog.hub.notes': '部署说明',
  'catalog.hub.unavailable':
    '缺少有效的仓库 ID 或完整镜像地址，请刷新目录后重试。',
  'catalog.hub.mismatch': '部署来源或所选文件已变化，请返回目录重新选择。',
  'catalog.hub.detailError': '无法加载详情，请重试或刷新目录。',
  'catalog.hub.platformRecipes': '平台配方',
  'catalog.hub.nimRecipes': 'NIM 服务配方'
};
