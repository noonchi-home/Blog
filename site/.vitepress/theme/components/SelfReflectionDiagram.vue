<!-- 슬라이드 23 (Nightly Self-Reflection)을 간략하게 그린 벡터 -->
<template>
  <figure class="np-diagram">
    <svg viewBox="0 0 688 292" role="img" aria-label="밤 자기반성: 오늘 FSM과 하루 기록을 밤마다 네 단계로 검토해 내일 FSM을 만들고, 다음 날 새 버전으로 판단한다">
      <defs>
        <marker id="refl-ink" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0L10 5L0 10z" class="f-ink" />
        </marker>
        <marker id="refl-brand" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0L10 5L0 10z" class="f-brand" />
        </marker>
      </defs>

      <!-- 하루 주기: 내일 FSM에서 오늘 FSM으로 돌아오는 고리 -->
      <path d="M613 24V14H75V22" class="l-brand" fill="none" marker-end="url(#refl-brand)" />
      <text x="344" y="10" class="t-small f-brand">다음 날 새 버전으로 판단 · 밤마다 반복</text>

      <rect x="0" y="26" width="150" height="52" class="s-paper" />
      <text x="75" y="48" class="t-pill">오늘 FSM</text>
      <text x="75" y="65" class="t-small f-cap">전이 규칙 · 타이머</text>

      <rect x="179" y="26" width="150" height="52" class="s-panel" />
      <text x="254" y="48" class="t-pill">하루 기록</text>
      <text x="254" y="65" class="t-small f-cap">낮의 Trigger · 실행 결과</text>

      <rect x="358" y="26" width="150" height="52" class="s-paper-brand" />
      <text x="433" y="57" class="t-pill f-brand">밤 자기반성</text>

      <rect x="538" y="26" width="150" height="52" class="s-brand" />
      <text x="613" y="48" class="t-pill f-on">내일 FSM</text>
      <text x="613" y="65" class="t-small f-on">새 버전</text>

      <path d="M151 52H175" class="l-ink" marker-end="url(#refl-ink)" />
      <path d="M330 52H354" class="l-ink" marker-end="url(#refl-ink)" />
      <path d="M509 52H534" class="l-brand" marker-end="url(#refl-brand)" />

      <!-- 밤 자기반성을 펼친 네 단계 -->
      <path d="M358 79L0 100M508 79L688 100" class="l-rule" fill="none" />
      <g v-for="s in steps" :key="s.n" :transform="`translate(${s.x} 104)`">
        <rect width="163" height="76" :class="s.n === 4 ? 's-tint-flat' : 's-panel'" />
        <circle cx="18" cy="20" r="9" :class="s.n === 4 ? 's-brand' : 's-ink'" />
        <text x="18" y="24" class="t-tag f-on">{{ s.n }}</text>
        <text x="34" y="25" class="t-head">{{ s.name }}</text>
        <text x="12" y="48" class="t-body">{{ s.l1 }}</text>
        <text x="12" y="65" class="t-body" :class="{ 'f-brand': s.n === 4 }">{{ s.l2 }}</text>
      </g>
      <path v-for="a in stepArrows" :key="a" :d="a" class="l-ink" marker-end="url(#refl-ink)" />

      <!-- 컵 사례 -->
      <text x="0" y="210" class="t-head">컵 사례 <tspan class="f-cap">· 아직 쓰던 컵을 치우려다 취소된 날</tspan></text>
      <g v-for="c in cups" :key="c.n" :transform="`translate(${c.x} 222)`">
        <rect width="216" height="68" class="s-paper-grid" />
        <text x="12" y="22" class="t-head">{{ c.n }}  {{ c.name }}</text>
        <text x="12" y="42" class="t-body">{{ c.l1 }}</text>
        <text x="12" y="59" class="t-body f-brand">{{ c.l2 }}</text>
      </g>
      <path d="M217 256H232" class="l-ink" marker-end="url(#refl-ink)" />
      <path d="M453 256H468" class="l-ink" marker-end="url(#refl-ink)" />
    </svg>
    <figcaption>밤 자기반성. 낮의 기록으로 사용자 FSM을 고치고, 형식 검사를 통과한 수정만 다음 날 새 버전에 반영한다.</figcaption>
  </figure>
</template>

<script setup>
// 밤 자기반성 네 단계 (슬라이드 23 A)
const steps = [
  { n: 1, name: '에피소드 나누기', l1: '장면그래프 변화를', l2: '상태 단위로 분할', x: 0 },
  { n: 2, name: '어긋남 찾기', l1: 'FSM이 낸 행동과', l2: '실제 결과를 비교', x: 175 },
  { n: 3, name: '수정안 만들기', l1: '속성 · 관계 조건 수정', l2: '타이머 시간 조절', x: 350 },
  { n: 4, name: '형식 검사', l1: '목록 밖 단어 없음', l2: '통과한 수정만 반영', x: 525 },
]
const stepArrows = ['M164 142H171', 'M339 142H346', 'M514 142H521']
// 컵 사례 세 장면 (슬라이드 23 B)
const cups = [
  { n: 1, name: '어긋남 찾기', l1: '(사람, 들고 있다, 컵1) 시작', l2: '→ 치우기 취소, 쓰던 컵이었음', x: 0 },
  { n: 2, name: '고친 FSM', l1: '음수 중에 전이 추가', l2: '사람.장소 → 거실 / Stop_Timer', x: 236 },
  { n: 3, name: '다음 날', l1: '10초 안에 사람이 거실로 돌아옴', l2: '→ 계획 버림, 쓰던 컵 그대로', x: 472 },
]
</script>
