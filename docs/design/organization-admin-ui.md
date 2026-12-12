# GPUStack 组织工作台：前端评审方案

状态：待评审，只提交本文。UI 评审分支 `design/organization-admin-ui`，切自固定主分支 SHA；未批准前不实施。后端基线 [f0dc6d2](https://github.com/hariag/gpustack/blob/f0dc6d25cdec28a5cacd01f6563e99a4f91a8687/gpustack/routes/routes.py)，UI 基线 [09d7f79](https://github.com/hariag/gpustack-ui/blob/09d7f7995a89ee509361770cf35ee7129f590fd9/config/routes.ts)。根据固定源码和既有两条管理员只读回执编制；未执行新增页面、写请求、并发、浏览器或隔离验收。不能把源码检查或草案当发布通过。

## 1. 结论与交付界限

后端已有开源组织、组织身份和成员/组授权；UI 有组织路径、权限入口和请求扩展点，不代表可用的组织控制台，更不等于整个控制台已实现租户隔离。独立按开源接口实现，不复制企业插件，不通过开启菜单绕过授权。第一期是“组织工作台”：组织列表、详情、组织上下文和成员查看；成员增加先做平台管理员路径。Owner 自助增员、组穿透与高危写入后置，实际依赖见第 6 节。平台全局组管理、跨全站租户切换、配额、账单、预算、SSO 自动入组和自助邀请均不随此方案发布。稳定账务关联将来可用 (GPUStack 实例命名空间, ORG principal ID)；不联接名称、请求头、用户 ID、平台 All 或 New API group。本期不引入计费依赖。

## 2. 固定 API 合同

所有路径带 `/v2`；本表中的 ORG ID 指稳定的 Organization principal ID。服务端授权是准绳，按钮显示仅帮助用户。组织接口默认可从 OpenAPI 文档隐藏，但仍在服务端挂载并鉴权；不能将生成的 SDK 缺方法等同于没有接口。授权及响应的精确契约在 O0 以固定 OpenAPI/源码和消费者测试锁定；不自行发明成功码。

| 接口 | 请求 | 返回/适用与限制 |
|---|---|---|
| `GET /users/me/organizations` | 不注入 org header | 数组 `[{organization,role}]`，Personal 排在前且 role 可表现为 owner，但不是 ORG Owner；直接与组成员资格折叠为有效角色。同角色多来源不重复。 |
| `GET /organizations` | 全局列表，`page,perPage,search,sort_by`；常规列表不用 watch | 平台管理员；`{items,pagination}`。名称、显示名、创建/更新时间可排序。 |
| `POST /organizations` | `{name,display_name?,description?}` | 平台管理员；返回组织对象。name 为小写安全名称，保留 `personal/global/system/system-toolkit` 和 `user-N` 不允许；不自动入组。 |
| `GET /organizations/{org_id}` | 平台管理员读取指定组织 | 整个 `/organizations` CRUD 路由组均为平台管理员专用，包括按 ID 查详情。Owner/Member 的浏览器不调用此接口；概览从不带组织头的 `GET /users/me/organizations` 中取已授权的 `organization` 对象。常用字段 `id,name,display_name,description,is_personal,is_platform`，显示名空则回退名称。 |
| `PUT /organizations/{org_id}` | `{display_name,description}`，不改单独的 name/ID | 平台管理写操作；返回最新组织。本期不假定已有 ETag 或乐观锁。 |
| `DELETE /organizations/{org_id}` | 无 body；平台管理员确认后 | 平台组织保护；存在后端列出的关联资源/组绑定时拒绝，不假定支持 cascade。 |
| `GET /organizations/{org_id}/members` | 匹配 ORG scope | 成员/Owner/平台管理员；成员列表数组。页面按 principal ID 区分用户与组。读取 `principal_id,principal_kind,organization_id,role,created_at` 及显示标签，不把关系列表误当全部派生用户的展平结果。 |
| `POST /organizations/{org_id}/members` | `{principal_ids,role}`, role 只为 `owner/member` | Owner/平台管理员；user/group principal，可对批量请求原子处理，重复为 409、未知为 404，允许恢复软删除关系。UI 默认单成员操作；O2a 仅平台管理员添加用户或设置首位个人 Owner。组织 Owner 自助增员和组绑定后置；当前 API 的更宽授权不是首期 UI 已限制的安全边界。 |
| `PUT /organizations/{org_id}/members/{principal_id}` | `{role}` | Owner/平台管理员；修改已有关系角色，最后可用 Owner 等冲突由服务器拒绝。第一期不默认暴露。 |
| `DELETE /organizations/{org_id}/members/{principal_id}` | 无 body | Owner/平台管理员；可能因最后可用 Owner、组或 API key 关联而拒绝；不自动撤销 key、不自动解绑、不提供伪自助退组。 |
| `GET /user-directory` | `page,perPage,search`；添加候选不传 `scope=current_org` | 当前后端允许当前 ORG Owner / 平台管理员；不加范围会返回平台候选，添加新成员又不能用只返回现有成员的过滤。O2a 工作台仅给平台管理员调用；O2b 必须有经批准的最小候选目录/邀请合同。 |
| `GET /groups` | 默认排除保留组；候选页按实际分页 | 认证的全局组目录，不是当前 ORG 独占数据。O0–O2a 不接这条目录、不展开组关系；后续仅在获批范围内绑定既有组，不管理全局组实体。 |
| `GET /users/me/organizations/{org_id}/clusters` | 真实 ORG scope；非管理员目标必须匹配请求组织 | 可选只读“可访问集群”；不代表这些集群由该组织拥有，不作为 O1/O2 上线的必需项。 |

补充边界：后端全局组管理有 `GET/POST /groups`、`GET/PUT/DELETE /groups/{group_id}`、`GET/POST /groups/{group_id}/members`、`DELETE /groups/{group_id}/members/{user_id}`；目录与全局管理员写权限不可混用。管理员查看某用户直接关系的 `/users/{id}/memberships` 不等于有效团队成员资格；`/organization-directory` 不授予权限。不设计不存在的邀请/接受、角色提升申请、自助退组接口。API key 管理走其既有独立接口和权限，不在成员弹窗显示 key 值及名称。

证据：[总路由](https://github.com/hariag/gpustack/blob/f0dc6d25cdec28a5cacd01f6563e99a4f91a8687/gpustack/routes/routes.py)、[组织 CRUD](https://github.com/hariag/gpustack/blob/f0dc6d25cdec28a5cacd01f6563e99a4f91a8687/gpustack/routes/organizations.py)、[组织成员](https://github.com/hariag/gpustack/blob/f0dc6d25cdec28a5cacd01f6563e99a4f91a8687/gpustack/routes/organization_members.py)、[本人范围](https://github.com/hariag/gpustack/blob/f0dc6d25cdec28a5cacd01f6563e99a4f91a8687/gpustack/routes/me_orgs.py)、[用户目录](https://github.com/hariag/gpustack/blob/f0dc6d25cdec28a5cacd01f6563e99a4f91a8687/gpustack/routes/users.py)、[用户组](https://github.com/hariag/gpustack/blob/f0dc6d25cdec28a5cacd01f6563e99a4f91a8687/gpustack/routes/user_groups.py)、[principal 与角色](https://github.com/hariag/gpustack/blob/f0dc6d25cdec28a5cacd01f6563e99a4f91a8687/gpustack/schemas/principals.py)、[API key 路由](https://github.com/hariag/gpustack/blob/f0dc6d25cdec28a5cacd01f6563e99a4f91a8687/gpustack/routes/api_keys.py)、[后端 P2 回归](https://github.com/hariag/gpustack/blob/f0dc6d25cdec28a5cacd01f6563e99a4f91a8687/tests/api/test_p2_routes.py)。

## 3. 角色、页面与旅程

| 身份 | 入口和列表 | 详情与成员 | 写操作 |
|---|---|---|---|
| 平台管理员 | 组织工作台可选“平台视图（全局）”与真实 ORG、Personal；全局可查全部组织 | 可管理授权范围中的组织 | 组织创建、编辑；可明确进入某 ORG 建立首任 Owner/增员；删组织和危险成员写入由独立门控 |
| 真实 ORG Owner（直接或组继承） | 只用服务端本人组织列表，同时可进 Personal | 概览读 me 中的组织对象，成员读匹配 scope 的成员接口 | O2a 只读，清楚告知可联系的平台管理员；O2b 再开最小增员，不直接查全局目录；Owner 不是平台管理员 |
| 真实 ORG Member | 本人可访问的组织 | 概览读 me 中的组织对象，成员读匹配 scope 的成员接口；无目录搜索、无成员操作按钮 | 无 |
| 无真实 ORG | 显示 Personal 与“尚未加入组织，请联系管理员” | 无伪 ORG；不查询别人的成员资料 | 无 |
| 过期/无登录 | 现有认证入口 | 不预读或缓存受保护数据 | 无 |

信息架构：保留现有 `#/access-control/organizations` 入口；子页使用 `#/access-control/organizations/:orgId/overview` 或 `#/access-control/organizations/:orgId/members`，只接受经授权的强类型 ID。Platform All 是“平台视图”而非虚拟组织，Personal 可表示用户主体而非 ORG。未知 ID、被移除或直接外链进入时：先清空旧数据，按身份检查，再给不泄露名称的无权限/不存在状态及返回列表；绝不悄悄切到 Personal/All 后保留原标题或写目标。工作台之外延续原控制台上下文，入口明确“组织切换只作用于本工作台”。

桌面线框（1280 px，复用现有控制台壳）：
```
GPUStack / 组织                   [当前组织：研发 A ▾]     [账户]
左导航  组织    |  组织 / 研发 A
                |  研发 A  [Owner]  @research-a
                |  [概览] [成员]                            [联系管理员]
                |  搜索名称           类型 [全部 ▾]       [刷新]
                |  名称             类型         角色      操作
                |  张三             用户         Owner     —
                |  模型服务团队     用户组       Member    …
```
窄屏线框（375 px，输入和焦点不横向溢出）：
```
[← 组织]         [研发 A ▾]
研发 A [Owner]
[概览] [成员]
[搜索成员               ] [筛选]
[联系管理员]
┌ 模型服务团队     [···] ┐
│ 用户组 · Member        │
└────────────────────────┘
```
窄屏用卡片替代表格；平台管理员的添加成员操作打开可关闭的全宽抽屉，桌面用侧抽屉。Owner 在 O2a 看到只读说明和“联系管理员”，不会看到无权使用的表单。切换菜单按“组织 / 个人 / 平台”分组，不只靠色彩区分；读模块支持首屏 skeleton、空、错误重试、权限变化与无结果，不能把加载失败显示为“无组织”。抽屉支持方向键/Tab/Esc，初始和关闭归还焦点；错误/切换用 live region，页面标题与表头有可读语义；以简体中文和英文 locale 键落地。Owner 角色名称建议“所有者”，不要叫“组织管理员”。窗口缩窄仍保留危险动作目标和确认句。

管理员创建示例：检查名称 → 提交创建 → 用户明确选首任 Owner → 在新 ORG scope 下提交关系 → 用详情/成员回读确认。第二步失败显示“组织已创建，首任所有者未设置”，用该 ID 继续或刷新重查，不删除新组织、不重复创建。管理员恢复可从平台列表找到无 Owner 的组织并重新设置。若第一个请求响应丢失，只按短名查重并要求管理员确认实际现存组织和 ID，不自动接管或重复 POST。

## 4. 请求、切换和缓存

依据 [tenant.py](https://github.com/hariag/gpustack/blob/f0dc6d25cdec28a5cacd01f6563e99a4f91a8687/gpustack/api/tenant.py)：无 header 时平台管理员=跨范围 / All，普通用户=自己的 Personal；显式 `X-Organization-Id` 指定 ORG 交给服务端校验真实活动资格，管理员可选授权范围内的组织；显式 USER 为本人 Personal 的独立类型。API key owner 会覆盖 header；SYSTEM 走集群归属，UI header 不是隔离边界。因此：
1. 用独立 `organizationClient(scope,sessionEpoch)` 与精确同源路由白名单，实现不注入 vs 显式 scope；所有 scoped path 的 ORG ID 必须与快照一致，不准 fallback、全局 interceptor 加头或失败后重试无头请求。不转发给 /v1、下载、事件流或外部域。header 字面量为 `X-Organization-Id`，HTTP 名称大小写不敏感；Org 值为十进制 principal ID。平台管理员显式选择 Personal 时用自己 USER principal ID；普通用户 Personal 走已验证的无头默认。O0 在真实网关锁定该合同。登录初始化完成前不发 scope 请求；me 列表和平台列表分别无 header。UI 不接受 org ID 或缓存中的角色充当证明。必须确保局部 client 不再经过会重写快照的全局 `window.fetch` 租户包装；用经验证的未包装 transport 或明确绕过契约，以最终发出的请求头验证，而不是只看调用处参数。
2. 类型明确 `PlatformAll | Personal(userPrincipalId) | Organization(orgPrincipalId)`；组织状态 `bootstrapping→ready→switching→ready/forbidden`。重新交验目标，切换立即卸载旧内容/抽屉，取消请求并递增 generation；旧请求即使不能取消，也不得提交数据、错误、401 登出或 toast。现有 Umi 全局 401 逻辑并不天然知道 generation：组织请求用可识别代际的专用 transport，对当前 401 才使用既有登录失效处理。
3. cache key 含 instance/origin、actor、session epoch、scope 类型/ID、endpoint 和规范化 query；保留受控内存短期缓存，先校验授权再展示，不写组织响应/权限进 localStorage；退出更换 epoch 与全量清理。多 tab 各自路由，不把切换广播为另一个 tab 的 active org；认证退出/失效继续依既有机制传播并清理。
4. 禁用或按 actor/scope 重挂组织路由 keep-alive；体现在 UI 可清空草稿与 selection。写请求点击时固定 org/target/session 快照，提交期间显示目标并防重，切换不重放、不发布到另一组织；网络掉线后的未知结果只能在原 scope 回读再决定，不自动重试写。跨 tab 的冲突提示刷新。未经逐页验证，不扩展至模型、试验场、集群、用量。

UI 入口：[routes](https://github.com/hariag/gpustack-ui/blob/09d7f7995a89ee509361770cf35ee7129f590fd9/config/routes.ts)、[organizations](https://github.com/hariag/gpustack-ui/blob/09d7f7995a89ee509361770cf35ee7129f590fd9/src/pages/organizations/index.tsx)、[access](https://github.com/hariag/gpustack-ui/blob/09d7f7995a89ee509361770cf35ee7129f590fd9/src/access.ts)、[app](https://github.com/hariag/gpustack-ui/blob/09d7f7995a89ee509361770cf35ee7129f590fd9/src/app.tsx)、[user atom](https://github.com/hariag/gpustack-ui/blob/09d7f7995a89ee509361770cf35ee7129f590fd9/src/atoms/user.ts)、[layout](https://github.com/hariag/gpustack-ui/blob/09d7f7995a89ee509361770cf35ee7129f590fd9/src/layouts/index.tsx)、[request config](https://github.com/hariag/gpustack-ui/blob/09d7f7995a89ee509361770cf35ee7129f590fd9/src/request-config.tsx)、[extensions](https://github.com/hariag/gpustack-ui/blob/09d7f7995a89ee509361770cf35ee7129f590fd9/src/request.extensions.ts)、[tenant fetch](https://github.com/hariag/gpustack-ui/blob/09d7f7995a89ee509361770cf35ee7129f590fd9/src/utils/tenant-fetch.ts)、[keep-alive](https://github.com/hariag/gpustack-ui/blob/09d7f7995a89ee509361770cf35ee7129f590fd9/config/keep-alive.ts)。可复用既有 `currentOrganizationIdAtom` 的显示偏好与兼容点，但不把全局 `currentOrganizationId`、`organizationList`、localStorage 或 enterprise 注入视为权限事实，均不得覆盖已捕获的类型化请求 scope。

## 5. 危险动作和错误

平台组织禁止删除；删除组织要求输入不可歧义的组织短名，并检查目标 ID 与当前授权；不提供强制级联。组绑定、API key 或其他占用返回阻止原因类别；不要透传含 key 名称的错误正文到浏览器日志、通知或遥测。409 区分重复添加、最后 Owner、其他资源占用；无稳定业务码时显示通用冲突并要求刷新，不能解析翻译文案作权限判定。400/422 校验错误标出已知字段并保留输入；403 清理敏感数据后刷新角色并提示；404 不泄露名称；429 退避读取，失败的写请求不自动重放；5xx/网络错误显示是否可能已提交。删除/降权为风险动作，初版默认隐藏本人直接关系的移除/降权，不猜组中是否包含当前操作者，不开放“退出组织”。网络丢响应时重新查询原组织和原关系，不用另一个组织推断。

后端对最后可用 Owner 有检查，包含活跃组 Owner 的处理；源码中检查与实际写入分开，不能证明跨事务防竞态。O3 在实际 PostgreSQL 两连接并发验证最后有效 Owner，包含两个人 Owner、组唯一 Owner/最后一位成员，以及组管理接口的等效写路径。危险 Owner 操作若保护未过不开放；若实测证实缺口，由另行批准的后端修复在同一组织锁/事务中守住不变量，前端提示不能替代。普通成员解绑也放在 O3 的独立门控。组织删除关联冲突后引导到已授权页面处理，不自动删除资源或撤销 key。

## 6. 实施顺序、落点与回滚

| 阶段 | 确切入口/新增文件建议 | 门槛及回滚 |
|---|---|---|
| O0 合同 | 在 UI 新增 `src/pages/organizations/__tests__/contract.test.ts` 与脱敏 API fixtures；对照固定后端路由、OpenAPI、实际身份 | 两仓版本配对，确认权限/业务码/头；仅测试，不开启功能 |
| O1 只读 | `config/routes.ts`、`src/pages/organizations/index.tsx` 加概览/成员页和 `components/OrganizationSwitcher.tsx`；新增 `src/services/organizations/client.ts` 和 `src/atoms/organization.ts`；`src/access.ts` 和 `src/locales` 按既有结构接入 | 匿名/无组织/成员/Owner/平台管理员，加延迟切换和跨用户缓存隔离；禁用独立工作台开关退回旧入口，不保留前端权限缓存 |
| O2a 平台管理员写 | `src/pages/organizations/components/{CreateOrganization,EditOrganization,AddMembers}.tsx`，复用 O1 client | 双步骤实际回读成功；先只增用户并指定首位个人 Owner。管理员入口不受普通租户目录依赖；关写入口不回滚已写关系，不做自动清理。 |
| O2b 委派增员 | 独立审批后接最小候选目录或邀请合同、服务端 role/候选选择策略 | 真实非管理员身份验证 UI/API、组目录边界和被拒请求没有副作用；不能靠按钮隐藏降权。未通过时 Owner 保持只读。 |
| O3 危险写 | `components/{RemoveMember,ChangeMemberRole,DeleteOrganization}.tsx`，按操作分别启用 | 真实 PG 并发、占用冲突、键权限与审计脱敏过关；未过保持隐藏，不改变后台本有授权；功能旗标可逐项回滚 |
| O4 全站与数据面隔离，单独立项 | 密钥、部署、资源、试验场、下载/监控、集群逐入口确认真正 scope | 不继承 O1 的“已隔离”声明；原有共享资源、平台特权和物理数据面单独验收。 |
| O5 按组织配额，单独立项 | 后端的资源准入与 Token 额度分别评审；已有用量统计不改名为配额 | 行为必须是超限拒绝、零上游调度/推理、并发下不超额；没有后端执行不先上线配置表单。 |

前端回滚切功能开关/前端发布版本，不迁移数据或删除关系；上线前记录前端/后端 SHA 和开关，灰度停止依据：任何跨租户响应、旧在途 401 将当前会话登出、错误写入组织、无活动 Owner 或持续不可恢复。错误指标用原因类、路径模板、相关 ID/耗时，不能记录 token、目录个人资料、body 或 key 名称；上报范围可哈希。静态检查复用 [仓库企业污染检查](https://github.com/hariag/gpustack-ui/blob/09d7f7995a89ee509361770cf35ee7129f590fd9/scripts/check-enterprise-pollution.cjs)，保留 [enterprise-ready 注册等待机制](https://github.com/hariag/gpustack-ui/blob/09d7f7995a89ee509361770cf35ee7129f590fd9/src/plugins/enterprise-ready.ts) 与 `routes.extensions.ts` 的覆盖顺序。在 OSS 默认不加载企业模块、不设置 `ENABLE_ENTERPRISE=true`；企业构建仍可按既有扩展覆盖入口，不能把开启企业变量当作实现。

## 7. 验收脚本和证据矩阵

准备隔离环境不用生产账号，固定两仓 commit、PostgreSQL 版本、固定网关、UI 所见版本；A/B 两组织分别放唯一数据标记；用户：平台管理员 P、直接 Owner OA、组继承 Owner GA、A 的 Member MA、B 的 Member MB、A/B 双成员 MAB、无组织 N。创建组织 C 作破坏性测试，存在 API key/组/资源绑定的组织要单独标识，测试后按环境流程清理。

| ID | 入口 → 操作 → 必须看到 |
|---|---|
| AC01 | 匿名、N、MA 分别登录工作台。匿名不取组织 API；N 只见 Personal 与空态；MA 只见 A，Owner 操作不出现且服务端拒绝 |
| AC02 | P、OA、GA、MA 用各自独立浏览器上下文进入同一 A，记录可见操作和真实后端响应；组继承 Owner 不等于平台管理员；浏览器内 OA/GA/MA 的概览只从 me 读取，不请求管理员详情 |
| AC03 | MAB 在 A→B 快速切换，测试代理推迟 A 的数据/401/500；B 上无 A 文案、数据、toast、登出；分别测试两标签页、浏览器前进后退、刷新、退出换账号 |
| AC04 | MA 打开 B 深链接并走直接 API 现有鉴权回归，后台拒绝且页面不带 B 数据。租户 A/B 与 Personal/All 分别断言实际请求；任何错误不使用无 header 自动降级 |
| AC05 | P 创建 C；首任 Owner 成功，切换真实 Owner 身份验收。模拟创建后掉响应和关系绑定失败，核实唯一组织 ID、可续办、无自动删除/重复创建 |
| AC06 | O2a：P 搜索并添加用户，OA/GA 页面不加载全局用户/组目录也不展开组成员；再验重复、未知、批量失败和缓存清理。O2b 另验后端最小目录与成员角色约束。；目录响应不泄露在日志/报表 |
| AC07 | 平台 All、Personal、组织切换分别断言实际响应与 API scope；API key/SYSTEM 在集成测试按归属执行，不使用 UI Header 授权限 |
| AC08 | O3：已有 key 或组等阻塞时，成员/组织关系不变，用户收到可行动提示、无 key 名称泄露；删除平台组织不可用且服务端拒绝；不走自动撤权 |
| AC09 | O3：同步发起两条删/降权，在两连接 PostgreSQL + 真后端上用回读证明仍至少一个活跃 Owner；另测组 Owner 最后有效成员移除路线；若未通过该门不上线 |
| AC10 | 桌面 1280 与 Windows Chromium/Edge 375 窄屏、键盘和至少一次辅助技术：角色标签、表格/卡片、焦点恢复、无无意横向滚动，中文英文切换 |
| AC11 | 模拟切换时在途写请求、用户失权、超时和重复提交；只有原 org/原对象可发生一次变更，不被新页当成功 |
| AC12 | 打开/关闭工作台及各写开关，验证既有模型/试验场/下载/SSO/企业扩展入口不被改写；用同一真实角色经正常 GUI 入口记录脱敏回执 |

在实现分支用仓库原有包管理与 [`scripts/test.mjs`](https://github.com/hariag/gpustack-ui/blob/09d7f7995a89ee509361770cf35ee7129f590fd9/scripts/test.mjs) 的 `pnpm test [path]` 跑定向和全量单测、项目已有类型检查及构建；静态/组件测试不计为真实浏览器。新增浏览器验收应使用独立浏览器 context 加真实登录，而非注入角色；合同测试用受控 fixtures。证据表每行填 fixture、用户入口、请求方法/路径/响应码、回读值、后端/前端 commit、运行时间和截图或日志索引，密钥及个人数据全部脱敏。当前 AC01–AC12：NOT RUN。此前已有管理员对 `GET /v2/organizations`、`GET /v2/users/me/organizations` 的 200 只读回执，不覆盖上述角色、写入或验收。

## 8. 评审决定

1. 同意先 O0–O2a（工作台读 + 平台管理员写），组织切换仅作用于工作台，Owner 自助增员另审？
2. 同意平台管理员独占首期写操作，Owner 先只读；组选取与自助离开均后置，等服务器权限与目录范围验证？
3. 同意 O3 需实际 PostgreSQL 少一 Owner 的并发证据；需要后端改动则另提交方案，而非用 UI 绕过？
4. 同意账务仅保留稳定组织 ID 约定；不以个人 scope、显示名、头、New API group 作为账务映射？是否希望“可访问集群”纳入一期可选只读？

## 9. 十轮设计复核记录

| 轮次 | 反查/反例 | 定稿调整 |
|---|---|---|
| R01 固定版本 | UI 路由入口存在不代表页面完整；主分支可变化 | 固定两仓 commit、列实际 UI 文件与 open source 范围 |
| R02 请求/响应 | CRUD 的分页对象与成员/me 返回数组不是同形；创建不带 Owner | 显式列合同，创建拆成可恢复两步 |
| R03 角色反例 | Personal 也可能显示 owner，组带来有效 Owner | 独立类型，权限矩阵用有效身份，不发明组织 admin |
| R04 端点覆盖 | `scope=current_org` 会只列既有成员，组目录与组写不同授权 | 修添加人候选参数、只绑定组并列准确嵌套路由 |
| R05 信任边界 | Admin 无 header=All，普通用户无 header=Personal；key/SYSTEM 不认客户端的同一解释 | 拒绝 fallback，将 scope 强类型并要求路由与 scope 一致 |
| R06 生命周期 | A 的迟到 401 可使 B 登出、keep-alive 可显示旧表单 | 专用 transport 与 generation、重新挂载、跨 tab 与退出措施 |
| R07 并发不变量 | 最后 Owner 检查不等于两事务防竞态，组成员删除也是旁路 | PostgreSQL 双连接测试作为危险写门槛，未通过保持关闭 |
| R08 冲突/个人信息 | 既有错误正文可带 key 名称；猜测冲突码错误 | 不输出底层正文、不编造码，按授权引导回读与恢复 |
| R09 用户旅程 | 窄屏表格、空态和深链接可能把实际权限问题伪装成没有数据 | 双线框、三种 scope 命名、明确焦点/翻译/不可访问状态 |
| R10 验收与切面 | Mock/200 无法证明跨组织不泄漏；也不能证明账务已接或全站已切 | 真实 GUI 验收与静态合同分开，加入回滚开关、账务 ID 边界和不声称已测 |
| R11 独立验权与兼容复核 | 按 ID 查组织同样挂在管理员路由；普通成员概览若直调会 403；贸然重命名旧入口会断深链接；开启企业变量可能等待不存在的插件 | 非管理员从本人组织清单取概览，明确头字面量，保留原入口和商业扩展覆盖顺序；收紧首期组绑定到平台管理员 |

| R12 用户旅程与目录边界 | 多角色走查发现基本旅程可走，但平台目录和旧回包不是按钮能修复的边界 | 把 Owner 增员迁到 O2b、平台写收敛到 O2a，补局部传输与组生命周期门槛 |
| R13 企业多租户对标 | 工作台、组织用量统计与全站硬隔离/硬配额不能互相替代 | 区分 O4 全站隔离与 O5 两种配额，补否决门及双租户验收 |

以上是十三轮设计复核及修订，不是实施完成、真实 GUI 验收通过或上线批准。

## 10. 角色旅程复核与越界发现

使用虚构组织 A、B 和上述固定源码走设计状态模型，不发 HTTP、不读取生产资料、不运行尚未实现的 UI。八个角色画像分三轮：**正常 14、权限边界 19、切换与迟到回复 12，共 45 项**。另作 12 个密钥范围、模型共享和配额边界断言。这些用于审视设计，不等同于实现验收。

| 画像 | 正常旅程 | 权限或状态边界 |
|---|---|---|
| 平台管理员 | 平台列表 → 建组织 → 设首位个人 Owner → 回读 | 第二步失败保留组织 ID；平台 All 不作默认写入目标 |
| A 直接 Owner，同时是 B Member | A 看概览、成员，切 B 后以 Member 展示 | 不把 A 写权带到 B；旧 API 在 A 内的可授权范围大于首期页面 |
| A 组继承 Owner | 继承的是组织内角色，不是平台管理权 | 组关系变化后回读权限；不能让旧角色缓存继续赋权 |
| A 普通 Member | 由本人组织列表进入 A，只读 | 不准改组织资料、改成员、用工作台浏览全局候选 |
| A/B 双组织 Member | 分别进 A、B，来回切换 | 路径和请求上下文必须一致；丢弃旧代回包、错误和成功提示 |
| 无组织用户 | 只见 Personal，并提示联系管理员 | Personal 的 owner 枚举不表示是 ORG Owner；不得自助加入 |
| 登录失效用户 | 当前会话认证失败后登录恢复 | 旧会话 401 不使新会话退出，旧资料不可渲染 |
| API Key / SYSTEM | 不作为工作台登录身份 | 密钥和 SYSTEM 仍按服务器自己的组织/集群归属，不信任 UI 头 |

这轮还在干净源码目录运行 5 个既有后端测试文件，**275/275 通过**：组织/租户上下文 49、事件流/可见性/认证 226。运行基底 `2991d385` 与发布后端 `f0dc6d25` 对比确认相关权限源文件与测试未改。它们是 mock/fixture 回归；短 JWT 警告来自测试夹具。未跑真实多个账号 GUI、HTTP 越界、实际 PostgreSQL 并发、现场全站隔离或配额。

### 上线前必须收紧的边界

1. **目录不是按组织隔离。** 现有 [用户目录](https://github.com/hariag/gpustack/blob/f0dc6d25cdec28a5cacd01f6563e99a4f91a8687/gpustack/routes/users.py#L417-L460)可让 Owner 在不缩小范围时得到平台候选；[组目录](https://github.com/hariag/gpustack/blob/f0dc6d25cdec28a5cacd01f6563e99a4f91a8687/gpustack/routes/user_groups.py#L99-L147)和[组成员读取](https://github.com/hariag/gpustack/blob/f0dc6d25cdec28a5cacd01f6563e99a4f91a8687/gpustack/routes/user_groups.py#L252-L281)也是全局读取边界。只隐藏按钮或列不等于服务器没有返回数据。O1 不接全局目录或组成员展开；O2a 仅平台管理员处理增员；O2b 必须先有经批准的最小候选或邀请接口。全站严格隔离的声明需要同时解决旧目录 API 策略。
2. **Owner 的 API 授权不同于按钮。** [成员权限和角色输入](https://github.com/hariag/gpustack/blob/f0dc6d25cdec28a5cacd01f6563e99a4f91a8687/gpustack/routes/organization_members.py#L48-L69)是服务端合同。工作台不显示授 Owner/组绑定，并不能剥夺这些后端已授能力；若产品要强制只能加 Member、只有平台管理员能绑定组，应先收口后端授权。
3. **最后 Owner 与组生命周期。** 直接改组织成员有最后 Owner 保护，但[组侧删除路径](https://github.com/hariag/gpustack/blob/f0dc6d25cdec28a5cacd01f6563e99a4f91a8687/gpustack/routes/user_groups.py#L381-L409)不能当作有等效组织级约束的证据。组里最后有效成员、组是唯一 Owner、并发降权/解除关系都要实际 PostgreSQL 验收，未过不开放 O3。
4. **切换仍需实测最终请求头。** 现有[全局 401](https://github.com/hariag/gpustack-ui/blob/09d7f7995a89ee509361770cf35ee7129f590fd9/src/request-config.tsx#L60-L69)不随禁 toast 一起停止；[fetch 包装](https://github.com/hariag/gpustack-ui/blob/09d7f7995a89ee509361770cf35ee7129f590fd9/src/utils/install-fetch.ts#L6-L16)在有租户扩展的构建里也可能改写局部传输的上下文。验收必须看真正发出的作用域和回包发生时的当前身份，不能仅看调用参数；未观察到现网串组织，也不声称此风险已修。

## 11. 对标企业版多租户能力

基准是 [GPUStack 企业版多租户及配额说明](https://gpustack.ai/enterprise/)。下列是源码和本设计的覆盖差距，不是企业版功能实测。

| 能力 | 当前能覆盖 | 要达到对标还缺什么 |
|---|---|---|
| 创建组织、分组用户并隔离工作负载 | O2a 可创建和建立成员关系；后端已有 deployment/cluster 所有组织与共享授权基础 | 工作台不是隔离层。O4 需验 A/B 的独占资源、任务和数据在列表、详情、Watch、日志、导出和推理上互不可见，只允许明示共享；物理/网络/存储隔离另验。 |
| 按组织管理成员与角色 | O1 只读、O2a 平台管理员增加；后端 OWNER/MEMBER 加独立的平台管理员角色 | Owner 自助增员、目录最小化、组关系和角色变更待 O2b/O3，不能宣称细粒度自定义角色。 |
| 按组织设置资源与 Token 配额 | **未覆盖。** 已有 Token、实例时长、存储等用量计量 | O5 独立后端设计：资源由调度准入、扩缩容和释放执行；Token 在推理前预留、完成后结算/释放。明确单位、周期、并发、超限拒绝和审计。前端不能强制，New API 计费额度也不等于原始 Token 配额。 |
| 按组织隔离 API 密钥、模型部署与资源 | 后端有 [密钥按组织和创建人判定](https://github.com/hariag/gpustack/blob/f0dc6d25cdec28a5cacd01f6563e99a4f91a8687/gpustack/routes/api_keys.py#L79-L112)及[模型列表/Watch 作用域](https://github.com/hariag/gpustack/blob/f0dc6d25cdec28a5cacd01f6563e99a4f91a8687/gpustack/routes/models.py#L240-L278) | O4 逐面实测签发/吊销、推理、共享/独占与导出监控；[旧全局目标及显式共享](https://github.com/hariag/gpustack/blob/f0dc6d25cdec28a5cacd01f6563e99a4f91a8687/gpustack/routes/model_routes.py#L1429-L1462)要可识别，不能假定所有资源默认全隔离。 |

**对标验收门槛：** 用 A/B 两组织、同名模型和不同数据标记，分别走自有、另一组织独占、显式共享、角色或密钥撤销四条路径。GPU/CPU/存储上限与 Token 上限各做并发预留、释放、额度变更、超期和重复案例。被拒请求没有上游推理或资源调度副作用。O4/O5 没有真实验收前，页面不应展示看似已经生效的租户隔离/配额声明。

**本轮建议：** 用户批准后先做 O0–O1 和 O2a；Owner 从只读工作台起步，不先开放目录、危险写或配额。O2b–O5 各自另审，待有真实双租户及发放/撤销证据再扩大。
