// import { defineConfig } from 'vite'
// import react from '@vitejs/plugin-react'

// // https://vite.dev/config/
// export default defineConfig({
//   plugins: [react()],
// })

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/', // غير المسار ده حسب اسم الريبو بتاعك
  server: {
    host: 'localhost', // أو '0.0.0.0' لو عايز يفتح على الشبكة كلها
    port: 2025
  }
})
