import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";
import viteCompression from "vite-plugin-compression";

export default defineConfig({
  plugins: [
    tailwindcss(),
    reactRouter(),
    tsconfigPaths(),
    viteCompression({
      verbose: true, // Output compressed size to console
      disable: false,
      threshold: 10240, // Compress files larger than 10kB
      algorithm: "gzip",
      ext: ".gz",
    }),
  ],
  ssr: {
    noExternal: ["@uiw/react-textarea-code-editor", "prismjs"],
  },
});
