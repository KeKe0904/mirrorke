import DefaultTheme from 'vitepress/theme'
import MirrorList from './components/MirrorList.vue'
import MirrorSearch from './components/MirrorSearch.vue'
import HomeFeatures from './components/HomeFeatures.vue'
import CategoryGrid from './components/CategoryGrid.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }: { app: any }) {
    app.component('MirrorList', MirrorList)
    app.component('MirrorSearch', MirrorSearch)
    app.component('HomeFeatures', HomeFeatures)
    app.component('CategoryGrid', CategoryGrid)
  }
}
