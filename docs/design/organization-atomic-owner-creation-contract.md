# Atomic first Owner: original review contract

> Historical design, not the current API contract. The cumulative UI now includes a disabled-by-default pilot against backend draft #45. See [Organization product integration review](./organization-product-integration-review.md) for the exact pairing and validation levels.


**状态：设计待审，不是已公开接口。** 本分支只记录验收条件，不启用按钮、端点、运行时开关或企业能力。本说明不涵盖计费、资源配额、SSO 授权变化或生产发布。

## 已核实的当前行为

- `hariag/gpustack` 后端评审基线 `9711eb94bd0d6be8dea3d5df5a267775807e1154` 的 `gpustack/routes/organizations.py` 中，平台管理员 `POST /v2/organizations` 创建 ORG principal，但不在同一事务分配首位 Owner。
- `GET /v2/organization-directory` 是已有组织的列表与选择器，不是合格首位 Owner 的候选目录。旧 review 中的 `/v2/organizations/initial-owner-directory` 在当前基线上不可用，不是配套的正式契约。
- 因此，当前组织工作区不得以旧 “创建 ORG → 追加成员” 的两个请求模拟一次原子创建，也不得在新接口异常时静默退回旧 POST。保留上游常规控制台和已有 Enterprise 扩展的优先级。

## 待评审的严格流程

1. 平台管理员通过受审核、默认关闭的入口选择明确的首位 Owner。候选服务按策略只返回合格主体的最小必要字段（不返回邮件、凭据、密钥或外部身份数据）；上限分页、稳定排序；搜索不得改变授权。不得认为所有 SSO 主体均允许或均不允许，须先确定产品资格策略。
2. 提交时后端重新验证调用人仍为活跃、获授权的平台管理员；候选仍为实际有效的 USER，并满足策略。不信任按钮状态、早先查询结果、浏览器值或任何组织 Header 所声称的权限。
3. 在同一个 PostgreSQL 事务控制路径中，取得已评审的身份图写入保护，再查资格、创建 ORG 并写入直接 Owner membership。单次提交，不允许自动提交或把补写交给后台。锁顺序与现有用户停用、删除、身份提供方同步相容；不为保留最后一人而阻断外部授权的真实撤回。事务冲突、候选状态变化或第二条写入失败时，完全回滚。
4. 以数据库约束解决名称并发冲突，按审定错误合同提示并刷新。请求失去应答时不得自动重放，也不得把超时当作成功；产品上线前评审稳定的幂等键或可靠可回读收据。响应在事务成功后方可返回组织标识和初始 Owner 摘要。
5. 正常隔离验收通过后，前端仅在当前合法平台角色且肯定获知服务能力时显示创建动作；权限丢失/服务不支持时关闭，界面清晰提示，不把创建直接导向另一组织。后端为终态授权依据。

## 合并与产品验收门槛

| 验证 | 必须观察到 |
|---|---|
| 默认关闭、普通用户、已有组织 Owner、凭据失效 | 不可调用严格入口，不产生 ORG/成员写入；不改变既有扩展 |
| 平台管理员＋明确合格用户 | 同一提交中只新增一个 ORG 与同组织的直接 Owner；目标用户真实重新登录可见 |
| 后端拒绝停用、不合格或被并发撤权的候选 | 不产生孤儿组织，不映射成创建成功 |
| 同名并发、重复点击和响应丢失 | 独立连接验证最终仅允许一条合法组织记录，重复/不确定行为和回读明确 |
| 注入第二条写入失败、事务冲突与回滚 | 在真实 PostgreSQL 中两个对象都不存在；其它组织不变 |
| 真实 UI 角色边界 | Admin 正向、Owner/Member/跨组拒绝、已有 Enterprise 行为不变；无默认平台兜底 |

资源、部署、密钥发放和配额遵各自公开接口的权限与运行时契约，不从此初始化合同推导。此设计须和后端身份图/事务工作同步评审；留待真正公开、成对通过的浏览器与服务器候选接入。
