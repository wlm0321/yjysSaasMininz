import { defineConfig } from "vite";
import uni from "@dcloudio/vite-plugin-uni";
import { resolve } from "path";
import eslint from 'vite-plugin-eslint'

export default defineConfig(async () => {
  return {
    transpileDependencies: [
        '@vant/weapp' // 处理 vant-weapp 的 ES6+ 语法
      ],
    plugins: [uni(),eslint()],
    resolve: {
      alias: {
        "@": resolve(__dirname, "./src"),
      },
    },
  };
});
