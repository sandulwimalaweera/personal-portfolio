import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    rolldownOptions: {
      input: {
        portfolio: 'index.html',
        projects: 'projects/index.html',
      },
    },
  },
})
