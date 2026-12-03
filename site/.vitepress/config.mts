import { defineConfig } from 'vitepress'

const repository = process.env.GITHUB_REPOSITORY?.split('/').at(-1)
const base = process.env.GITHUB_ACTIONS === 'true' && repository ? '/' + repository + '/' : '/'

export default defineConfig({
  lang: 'ko-KR',
  title: 'NOONCHI',
  description: '눈치(NOONCHI)는 LG의 홈 로봇 클로이드(CLOiD)를 위한 의사결정 시스템 프로토타입이다.',
  // blog.md를 사이트 첫 화면으로 보여 준다
  rewrites: { 'guide/blog.md': 'index.md' },
  base,
  // 디자인 토큰은 흰 바탕 하나만 정의하므로 다크 모드를 끈다
  appearance: false,
  head: [
    ['link', { rel: 'icon', type: 'image/png', href: base + 'brand/mascot.png' }],
    // 디자인 토큰의 서체: Pretendard
    [
      'link',
      {
        rel: 'stylesheet',
        href: 'https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css',
      },
    ],
  ],
  themeConfig: {
    logo: '/brand/header-icon.png',
    nav: [{ text: 'Blog', link: '/' }],
    sidebar: false,
    search: { provider: 'local' },
    outline: { level: [2, 3], label: '이 페이지에서' },
  },
})
