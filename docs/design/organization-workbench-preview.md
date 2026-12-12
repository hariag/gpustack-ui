# 组织工作台只读预览

基于组织方案 O0–O1。默认关闭，必须在构建或开启开发服务器时设置 `ENABLE_OSS_ORGANIZATION_WORKBENCH=true`。启用企业构建时仍使用原扩展，不接管企业路由。此分支不增加组织、成员、角色、配额或计费的写入；不修改服务端、全局菜单权限或全站组织切换。

## 启动

1. 使用仓库固定的 Node/pnpm 版本安装依赖：`pnpm install --frozen-lockfile`。
2. 隔离测试用 `PROXY_HOST=http://127.0.0.1:<后台端口> ENABLE_OSS_ORGANIZATION_WORKBENCH=true pnpm dev` 启动。不要指向现有生产实例。
3. UI 入口是「访问控制 / 组织」，也可进入 `/#/access-control/organizations`。生产模式用同一环境变量运行 `pnpm build`，把 `dist` 和真实后台 API 配为同源。
4. 使用独立会话以平台管理员、组织所有者、成员或没有组织的账户进入，并单独验证共享访问与多组织切换。组织写操作由隔离测试的后端夹具完成，不通过预览页面。
5. 停用预览时移除构建变量并重新构建；不迁移数据，无写入可回滚。

## 合同

- 工作台只发同源 GET，不用全局租户头注入。仅成员列表发送与路径一致的 `X-Organization-Id`；不做无头降级，不做跨源跳转，不预读其他角色目录。
- 普通用户的概览来自自己的组织清单；即使是 Owner 也不请求管理详情。平台管理员使用独立列表和详情读取。
- Personal 是一个独立入口，不能当组织读取成员。匿名、失效和无权分别处理，迟到结果不写回新路由。
- 核验命令：`pnpm test src/pages/organizations`、`pnpm check:locales`、`ENABLE_OSS_ORGANIZATION_WORKBENCH=true pnpm build`。

## 手工浏览器回归

从组织列表用鼠标点击组织名称，再用 Tab 聚焦链接并按 Enter；两种方式都应打开概览。不要只把详情 URL 粘贴进地址栏，直达链接成功不能证明列表入口可点。详情中点「成员」，再从组织切换器切到另一组织；上一组织独有的成员不得继续显示。用只有 A 成员权限的账号直达 B 成员页应得到通用拒绝页。
