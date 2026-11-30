import { defineConfig } from "vite";
import { accounts } from "./server/accounts.js";
export default defineConfig({
  server: {
    fs: {
      deny: [
        ".env",
        ".env.*",
        "*.{crt,pem}",
        "**/.git/**",
        "**/.local-face/**",
        "**/*.sqlite*",
      ],
    },
  },
  plugins: [
    {
      name: "local-face-accounts",
      configureServer(server) {
        server.middlewares.use(accounts);
      },
      configurePreviewServer(server) {
        server.middlewares.use(accounts);
      },
    },
  ],
});
