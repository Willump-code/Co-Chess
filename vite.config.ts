import { defineConfig } from 'vite'

export default defineConfig({
  base: '/Co-Chess/',
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        game: 'game.html'
      }
    }
  }
})
