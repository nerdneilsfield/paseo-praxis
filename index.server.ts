import type { PluginServerContext } from "@getpaseo/plugin/server";
import { runAcpProvider } from "@getpaseo/plugin/server/acp";

export default function contribute(server: PluginServerContext) {
  server.registerProvider(
    runAcpProvider({
      id: "praxis",
      label: "Praxis",
      description: "Praxis coding agent over ACP (`praxis acp`)",
      command: ["praxis", "acp"],
    }),
  );
  return () => {};
}
