import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite' // 👈 این خط اضافه میشه

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(), // 👈 این خط هم اضافه میشه
  ],
})