import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import viteTomlConfig from "./plugins/vite-toml-config";

const tomlConfig = viteTomlConfig({
    path: "config.toml",
    prefix: "VITE_",
});

console.log(tomlConfig.config.apply("define"));

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [react(), tomlConfig],
    base: "vite-starter",
    define: {
        global: "window", // 将 global 替换为 window
        // 安全地注入部分 process.env 变量，只暴露必要的变量
        // 'process.env': {
        //     NODE_ENV: NODE_ENV,
        //     PLATFORM: platform,
        //     APP_VERSION: JSON.stringify(version),
        //     API_BASE: process.env.VITE_API_BASE,
        // },
        ...tomlConfig.config.apply("define"),
    },
    build: {
        outDir: "docs",
    },
});
