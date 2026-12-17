/**
 * PC / 桌面端 UI 入口。
 *
 * 宽屏表格、侧栏、查询表单等 `@beangle/bui-vue` 组件和样式集中从这里导出，主入口保持
 * 平台无关，移动端（Vant）不会进入 PC 组件依赖链。应用仍只声明 `@openurp/sdk-vue`。
 */
import '@beangle/bui-vue/styles/theme.css'
import '@beangle/bui-vue/styles/table.css'
import '@beangle/bui-vue/styles/data-grid.css'
import '@beangle/bui-vue/styles/query-form.css'
import '@beangle/bui-vue/styles/form-grid.css'
import '@beangle/bui-vue/styles/workbench.css'
import '@beangle/bui-vue/styles/underline-tabs.css'
import '@beangle/bui-vue/styles/drawer-form.css'
import '@beangle/bui-vue/styles/side-nav.css'
import '@beangle/bui-vue/styles/signature-pad.css'

export * from '@beangle/bui-vue'
