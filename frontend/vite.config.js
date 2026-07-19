import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'

export default defineConfig({
  base: '/Vehicle-Emi-Tracker/',   // Replace with your exact repository name
  plugins: [
    react(),
    babel({
      presets: [reactCompilerPreset()]
    })
  ]
})