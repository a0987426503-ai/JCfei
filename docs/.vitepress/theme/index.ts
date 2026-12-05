import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import './styles/glacier.css'
import GlacierLayout from './components/GlacierLayout.vue'
import GlacierHome from './components/GlacierHome.vue'
import AnswerFirst from './components/AnswerFirst.vue'
import FactSourceNote from './components/FactSourceNote.vue'
import ProviderLeaderboard from './components/ProviderLeaderboard.vue'
import BudgetClientCalculator from './components/BudgetClientCalculator.vue'
import FaqBlock from './components/FaqBlock.vue'
import RelatedReading from './components/RelatedReading.vue'

export default {
  extends: DefaultTheme,
  Layout: GlacierLayout,
  enhanceApp({ app }) {
    app.component('GlacierHome', GlacierHome)
    app.component('AnswerFirst', AnswerFirst)
    app.component('FactSourceNote', FactSourceNote)
    app.component('ProviderLeaderboard', ProviderLeaderboard)
    app.component('BudgetClientCalculator', BudgetClientCalculator)
    app.component('FaqBlock', FaqBlock)
    app.component('RelatedReading', RelatedReading)
  }
} satisfies Theme
