# paseo-praxis

让 [Paseo](https://paseo.sh) 通过 ACP 运行 Praxis 编码代理的 provider 插件。插件用 `runAcpProvider` 注册 provider `praxis`，在 agent 的工作目录里启动 `praxis acp`，经 stdio 与它通信（见 `index.server.ts`）。

## 安装

要求：Paseo 0.21.5 或更高，并已开启插件功能（`pluginsEnabled`）；Paseo daemon 所在机器的 PATH 里有 Praxis 0.4，并已配置好模型账户。

这个插件没有发布到 npm，直接从 GitHub 安装（`--ref` 选版本标签），也可以从本地克隆的目录安装：

```bash
paseo plugin install git:nerdneilsfield/paseo-praxis --ref v0.1.0
paseo plugin install /path/to/paseo-praxis
```

插件是否加载由你在 Paseo 里决定，本仓库不会替你开启。加载后，新建 agent 时选择 **Praxis**。

## 模型、模式和 effort

Praxis 通过 ACP 的 configOptions 声明三个选项，Paseo 在输入框旁显示它们：

- Model：`models/list` 返回的模型。
- Mode：`build` 或 `plan`。
- Effort：`default`，以及 Praxis 支持的各级推理 effort。

在 Paseo 里切换，等同于在 Praxis 里执行 `/model`、`/mode`、`/effort`。

Paseo 对每个 Praxis 二进制只发现一次这份目录，并缓存。发现时会开一个 Praxis 会话，所以升级 Praxis 后可能多出一个空会话。

## 会话

会话保存在 Praxis daemon 里。关掉编辑器后，工作仍在 daemon 中继续，之后可以用 `loadSession` 恢复，要求工作区与会话所属工作区一致。首次创建会话时，如果没有 daemon 在运行，会在 Praxis 状态目录里拉起一个，它在 Paseo 之外继续运行。

## 修改二进制路径或连接远端

插件本身没有设置项。Paseo 的 provider 覆盖已经足够：在 daemon 的 `config.json` 里写

```json
{
  "agents": {
    "providers": {
      "praxis": {
        "command": ["/path/to/praxis", "acp"],
        "env": { "PRAXIS_REMOTE": "user@host" }
      }
    }
  }
}
```

`command` 整体替换启动命令，也可以直接写成 `["praxis", "acp", "--remote", "host"]`；`--remote` 对应 Praxis 的 ssh 远端 daemon，此时工作区路径是远端路径。瘦客户端 `praxis-remote` 同样支持 `acp`，把它写进 `command` 即可。

## 支持的功能

- 会话、流式消息、工具调用、取消（`session/cancel`）。
- 模型、模式和 effort 选择（见上）。
- 恢复历史会话。
- 图片与嵌入资源。
- 每次模型调用后的上下文用量（`usage_update`）。
- Praxis 进入自主模式时的权限确认（Allow once / Reject）。

## 限制

- Paseo 传入的 MCP servers 不会被 Praxis 使用。
- 没有声明 `installation`，Paseo 的 provider 设置页不显示版本和更新信息。

## 开发

```bash
npm install
npm run typecheck
```

`scratch/acp-probe.mjs` 是本地验证脚本（已加入 .gitignore）。

## 许可

MIT
