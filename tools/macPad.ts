import { existsSync } from "node:fs";
import { spawn } from "node:child_process";
import { createInterface } from "node:readline";
import { resolve } from "node:path";
import type { Plugin } from "vite";

export function macPad(): Plugin {
  const binary = resolve("node_modules/.cache/br-bear-star/dual-sense");
  let enabled = false;
  return {
    name: "br-bear-local-dualsense",
    apply: "serve",
    config({ server }) {
      // Match start.sh, leaving ordinary dev/test servers on browser input.
      enabled =
        process.platform === "darwin" &&
        server?.host === "127.0.0.1" &&
        server.port === 5173 &&
        !!server.open &&
        existsSync(binary);
      return {
        define: { "import.meta.env.VITE_MAC_PAD": JSON.stringify(enabled) },
      };
    },
    configureServer(server) {
      if (!enabled) return;
      server.middlewares.use("/__dual-sense", (req, res) => {
        const host = "127.0.0.1:" + req.socket.localPort;
        if (
          req.method !== "GET" ||
          req.socket.remoteAddress !== "127.0.0.1" ||
          req.headers.host !== host ||
          req.headers["sec-fetch-site"] !== "same-origin" ||
          req.headers.accept !== "text/event-stream" ||
          (req.headers.origin && req.headers.origin !== "http://" + host)
        ) {
          res.writeHead(403).end();
          return;
        }
        res.writeHead(200, {
          "Content-Type": "text/event-stream",
          "Cache-Control": "no-store",
          "Cross-Origin-Resource-Policy": "same-origin",
        });
        res.flushHeaders();
        const reader = spawn(binary, [], {
          stdio: ["ignore", "pipe", "inherit"],
        });
        const stream = createInterface({ input: reader.stdout });
        stream.on("line", (data) => {
          if (!res.destroyed && !res.writableNeedDrain)
            res.write("data: " + data + "\n\n");
        });
        reader.on("error", () => res.end());
        reader.on("exit", () => res.end());
        res.on("close", () => {
          stream.close();
          reader.kill();
        });
      });
    },
  };
}
