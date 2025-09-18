const { defineConfig } = require('@vue/cli-service')
const Components = require('unplugin-vue-components/webpack')
const { QuasarResolver } = require('unplugin-vue-components/resolvers')

module.exports = defineConfig({
  transpileDependencies: true,

  configureWebpack: {
    plugins: [
      Components({
        resolvers: [QuasarResolver()]   // 👈 enables auto-import for Quasar
      })
    ]
  }
})
