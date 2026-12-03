<!-- 슬라이드 21 (Decision Agent의 동작)을 간략하게 그린 벡터 -->
<template>
  <figure class="np-diagram">
    <svg viewBox="0 0 688 228" role="img" aria-label="Decision Agent의 일곱 단계: Trigger 고르기, FSM 전이, 타이머, 미리 계획, 실행, 취소, 밤 자기반성">
      <defs>
        <marker id="agent-ink" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0L10 5L0 10z" class="f-ink" />
        </marker>
      </defs>

      <g v-for="s in steps" :key="s.n" :transform="`translate(${s.x} ${s.y})`">
        <rect width="160" height="92" class="s-paper-brand" />
        <rect width="160" height="28" class="s-brand" />
        <text x="10" y="19" class="t-head f-on">{{ s.n }}  {{ s.name }}</text>
        <rect x="114" y="6" width="38" height="16" rx="8" :class="s.llm ? 's-on' : 's-tint'" />
        <text x="133" y="18" class="t-tag f-brand">{{ s.llm ? 'LLM' : '코드' }}</text>
        <text x="10" y="52" class="t-body">{{ s.l1 }}</text>
        <text x="10" y="72" class="t-body">{{ s.l2 }}</text>
      </g>

      <!-- 단계 사이 화살표 -->
      <!-- marker-end는 마지막 선에만 붙으므로 화살표마다 path를 나눈다 -->
      <path v-for="a in arrows" :key="a" :d="a" class="l-ink" marker-end="url(#agent-ink)" />
      <path d="M608 93V104H80V117" class="l-ink" fill="none" marker-end="url(#agent-ink)" />

      <!-- 누가 하나 -->
      <rect x="528" y="120" width="160" height="92" class="s-panel" />
      <rect x="540" y="136" width="38" height="16" rx="8" class="s-on-brand" />
      <text x="559" y="148" class="t-tag f-brand">LLM</text>
      <text x="586" y="148" class="t-body">관찰·선택·계획</text>
      <rect x="540" y="164" width="38" height="16" rx="8" class="s-tint" />
      <text x="559" y="176" class="t-tag f-brand">코드</text>
      <text x="586" y="176" class="t-body">실행 시점 결정</text>
      <text x="540" y="202" class="t-body f-cap">LLM은 고르고, 코드가 실행</text>
    </svg>
    <figcaption>Decision Agent의 일곱 단계. LLM은 관찰·선택·계획·수정을, FSM 코드는 로봇의 실행 시점을 맡는다.</figcaption>
  </figure>
</template>

<script setup>
// 슬라이드 21의 7단계 (위 줄 4개, 아래 줄 3개)
const steps = [
  { n: 1, name: 'Trigger 고르기', llm: true, l1: '장면 변화에서', l2: '이벤트 하나 선택', x: 0, y: 0 },
  { n: 2, name: 'FSM 전이', llm: false, l1: '현재 상태에서', l2: '맞는 전이만 실행', x: 176, y: 0 },
  { n: 3, name: '타이머', llm: false, l1: '시작·정지, 만료 시', l2: 'Timeout 이벤트', x: 352, y: 0 },
  { n: 4, name: '미리 계획', llm: true, l1: '행동 계획을 미리', l2: '작성하고 검증', x: 528, y: 0 },
  { n: 5, name: '실행', llm: false, l1: '사전조건 재확인 후', l2: 'Robot FSM으로 실행', x: 0, y: 120 },
  { n: 6, name: '취소', llm: false, l1: '중단 조건이면', l2: '남은 단계 취소', x: 176, y: 120 },
  { n: 7, name: '밤 자기반성', llm: true, l1: '하루 기록과 대조해', l2: '전이·타이머 수정', x: 352, y: 120 },
]
// 같은 줄의 단계 사이 화살표
const arrows = ['M161 46H174', 'M337 46H350', 'M513 46H526', 'M161 166H174', 'M337 166H350']
</script>
