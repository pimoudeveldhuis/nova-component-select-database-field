import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig(({ mode }) => ({
    plugins: [vue()],
    build: {
        outDir: 'dist',
        emptyOutDir: true,
        minify: mode === 'production',
        lib: {
            entry: fileURLToPath(new URL('./resources/js/field.js', import.meta.url)),
            name: 'SelectDatabaseField',
            formats: ['iife'],
            fileName: () => 'js/field.js',
        },
        rolldownOptions: {
            external: ['vue', 'laravel-nova'],
            output: {
                globals: {
                    vue: 'Vue',
                    'laravel-nova': 'LaravelNova',
                },
            },
        },
    },
}))
