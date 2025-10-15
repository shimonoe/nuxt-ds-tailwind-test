import { addComponentsDir, createResolver, defineNuxtModule } from '@nuxt/kit';

export default defineNuxtModule({
  meta: {
    // Usually the npm package name of your module
    name: '@module/design-system',
    // The key in `nuxt.config` that holds your module options
    configKey: 'designSystem',
    // Compatibility constraints
    compatibility: {
      // Semver version of supported nuxt versions
      nuxt: '>=3.14.0'
    }
  },
  // Default configuration options for your module, can also be a function returning those
  defaults: {},
  // Shorthand sugar to register Nuxt hooks
  hooks: {},
  // The function holding your module logic, it can be asynchronous
  setup(moduleOptions, nuxt) {
    const { resolve } = createResolver(import.meta.url)

    console.info('Design System Module Loaded\n')

    addComponentsDir({
      prefix: 'Ds',
      path: resolve('/modules/design-system/components'),
      pathPrefix: false,
      ignore: ['**/__tests__', '**/*.stories.*'],
    })
  }
})