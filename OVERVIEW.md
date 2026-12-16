This plugin adds Praxis as a provider in Paseo. Praxis is a coding agent that runs in the terminal. The plugin registers the provider `praxis` and starts `praxis acp` in the agent's working directory, talking to it over the Agent Client Protocol on stdio.

## Setup

Paseo 0.21.5 or later is required. Install Praxis 0.4 on the daemon machine, with `praxis` on the PATH of the Paseo daemon and a model account configured. The plugin is not on npm: install it from GitHub with `paseo plugin install git:nerdneilsfield/paseo-praxis --ref v0.1.0`, or from a local clone by path. Whether the plugin loads is up to you.

To use another binary path, or to run Praxis against a remote machine, override the provider launch in the Paseo `config.json` under `agents.providers.praxis`: `command` replaces the launch command (for example `["/opt/praxis/praxis", "acp", "--remote", "host"]`) and `env` sets variables such as `PRAXIS_REMOTE`. The plugin has no settings of its own.

## What it supports

- Sessions, streamed messages, tool calls and cancel.
- Model, mode (`build` or `plan`) and effort pickers in the composer, advertised by Praxis as ACP configOptions.
- Resuming an earlier session in the same workspace.
- Image attachments and embedded resources in prompts.
- Context usage reported after each model call.
- A permission prompt when Praxis starts autonomous mode.

Paseo discovers the model catalog once per Praxis binary and caches it. Discovery opens one Praxis session, so one empty session can appear after an upgrade.

Sessions live in the Praxis daemon, so work continues after the editor closes. The agent runs as the daemon user and starts the Praxis background service in the Praxis state directory if none is running.

## Limits

MCP servers passed by Paseo are not used by Praxis.
