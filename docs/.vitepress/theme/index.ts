import DefaultTheme from 'vitepress/theme'
import MirrorList from './components/MirrorList.vue'
import MirrorSearch from './components/MirrorSearch.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }: { app: any }) {
    app.component('MirrorList', MirrorList)
    app.component('MirrorSearch', MirrorSearch)
  }
}
