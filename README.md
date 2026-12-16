# paseo-praxis

让 [Paseo](https://paseo.sh) 通过 ACP 运行 Praxis 编码代理的 provider 插件。插件在 agent 的工作目录里启动 `praxis acp`，经 stdio 与它通信。

## 安装

先在 Paseo daemon 所在机器上安装 Praxis（0.3 及以上）并配置好模型账户，确保 daemon 的 PATH 里有 `praxis`。Paseo 需要 0.21.5 或更高，并已开启插件功能（`pluginsEnabled`）。

```bash
paseo plugin install /opt/dengqi/Source/langs/typescript/paseo-praxis
```

之后新建 agent 时选择 **Praxis**。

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

以下均来自 `praxis acp` 实际声明的能力：

- 会话、流式消息、工具调用、取消（`session/cancel`）。
- 恢复历史会话（`loadSession`），要求工作区与会话所属工作区一致。
- 图片与嵌入资源。
- 每次模型调用后的上下文用量（`usage_update`）。
- Praxis 进入自主模式时的权限确认（Allow once / Reject）。

## 限制

- Praxis 的 ACP 不声明 models、modes 和 config options，所以 Paseo 里没有模型或模式选择器。模型、effort、sandbox 由 Praxis 自己的配置决定。
- Paseo 传入的 MCP servers 不会被 Praxis 使用。
- 首次创建会话时会在 Praxis 状态目录里拉起 Praxis 后台 daemon，它在 Paseo 之外继续运行。
- 没有声明 `installation`，Paseo 的 provider 设置页不显示版本和更新信息。

## 开发

```bash
npm install
npm run typecheck
```

`scratch/acp-probe.mjs` 是本地验证脚本（已加入 .gitignore）。

## 许可

MIT
