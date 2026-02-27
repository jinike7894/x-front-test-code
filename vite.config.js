// vite.config.ts
import { defineConfig } from 'vite';
import path from 'path';
import uni from '@dcloudio/vite-plugin-uni';

// 生成随机字符串
function randomString(length = 6) {
  return Math.random().toString(36).substring(2, 2 + length);
}

export default defineConfig({
  plugins: [uni()],
  base: '/',
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        // ✅ 必须用字符串包裹 SCSS 代码
        additionalData: `@import "@/styles/variables.scss";`,
      },
    },
  },
  build: {
    sourcemap: false, // 建议关闭 source map，减小体积
    minify: 'terser', // 使用 terser 压缩
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
      },
    },
    rollupOptions: {
      output: {
        // ✅ 必须用模板字符串
        entryFileNames: (chunkInfo) => {
          return `assets/${chunkInfo.name}.${randomString()}.js`;
        },
        chunkFileNames: (chunkInfo) => {
          return `assets/${chunkInfo.name}.${randomString()}.js`;
        },
        assetFileNames: (assetInfo) => {
          if (assetInfo.name && assetInfo.name.endsWith('.css')) {
            return `assets/${assetInfo.name.replace('.css', '')}.${randomString()}.css`;
          }
          return `assets/${assetInfo.name}.${randomString()}.[extname]`;
        },
      },
    },
  },
});
