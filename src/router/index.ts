import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/test/v-tooltip',
      component: () => import('../pages/test/VTooltipTest.vue'),
    },
    {
      path: '/test/title-global-attribute',
      component: () => import('../pages/test/TitleGlobalAttribute.vue'),
    },
    {
      path: '/test/popover-tooltip',
      component: () => import('../pages/test/PopoverTooltip.vue'),
    },

  ],
})

export default router
