This plugin adds Praxis as a provider in Paseo. Praxis is a coding agent that runs in the terminal. The plugin starts `praxis acp` in the agent's working directory and talks to it over the Agent Client Protocol on stdio.

## Setup

Install Praxis 0.3 or later on the daemon machine, with `praxis` on the PATH of the Paseo daemon and a model account configured. Paseo 0.21.5 or later is required.

To use another binary path, or to run Praxis against a remote machine, override the provider launch in the Paseo `config.json` under `agents.providers.praxis`: `command` replaces the launch command (for example `["/opt/praxis/praxis", "acp", "--remote", "host"]`) and `env` sets variables such as `PRAXIS_REMOTE`. The plugin has no settings of its own.

## What it supports

- Sessions, streamed messages, tool calls and cancel.
- Resuming an earlier session (`session/load`) in the same workspace.
- Image attachments and embedded resources in prompts.
- Context usage reported after each model call.
- A permission prompt when Praxis starts autonomous mode.

## Limits

Praxis does not advertise models, modes or configuration options over ACP, so Paseo shows no model or mode picker for this provider. Model, effort and sandbox come from the Praxis configuration. MCP servers passed by Paseo are not used by Praxis. The agent runs as the daemon user and starts a Praxis background service in the Praxis state directory if none is running.
