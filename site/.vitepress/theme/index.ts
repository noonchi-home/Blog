import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import './theme.css'
import UserFsmDiagram from './components/UserFsmDiagram.vue'
import ExecTimingDiagram from './components/ExecTimingDiagram.vue'
import DecisionAgentDiagram from './components/DecisionAgentDiagram.vue'
import OntologySceneDiagram from './components/OntologySceneDiagram.vue'
import SelfReflectionDiagram from './components/SelfReflectionDiagram.vue'

export default {
  extends: DefaultTheme,
  // 슬라이드 9, 19~21, 23의 다이어그램을 blog.md에서 태그로 쓸 수 있게 등록한다
  enhanceApp({ app }) {
    app.component('UserFsmDiagram', UserFsmDiagram)
    app.component('ExecTimingDiagram', ExecTimingDiagram)
    app.component('DecisionAgentDiagram', DecisionAgentDiagram)
    app.component('OntologySceneDiagram', OntologySceneDiagram)
    app.component('SelfReflectionDiagram', SelfReflectionDiagram)
  },
} satisfies Theme
