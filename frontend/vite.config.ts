import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [react()],
    server: {
        port: 5173,
        host: true,
        allowedHosts: [
            'localhost',
            '127.0.0.1',
            '192.168.1.108',
            '172.21.80.1',
            'restaurant-demo-tr.loca.lt',
            '.loca.lt'
        ]
    }
})