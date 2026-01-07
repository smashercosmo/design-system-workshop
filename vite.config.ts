/// <reference types="vitest" />
/// <reference types="vite/client" />

import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import React from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import svgr from "vite-plugin-svgr";

const __dirname = dirname(fileURLToPath(import.meta.url));

export default defineConfig(() => {
  return {
    build: {
      outDir: "build",
      sourcemap: "hidden" as const,
    },
    plugins: [
      React(),
      svgr({
        svgrOptions: {
          svgProps: {
            "aria-hidden": "true",
            focusable: "false",
          },
        },
      }),
    ],
    resolve: {
      alias: {
        "@": resolve(__dirname, "./src"),
        "@icons": resolve(__dirname, "./src/assets/icons"),
      },
    },
  };
});
