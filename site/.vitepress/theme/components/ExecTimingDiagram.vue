<!-- 슬라이드 20 (사용자 상태에 따른 실행 시점 판단)을 간략하게 그린 벡터 -->
<template>
  <figure class="np-diagram">
    <svg viewBox="0 0 688 300" role="img" aria-label="실행 시점: 사용자가 TV를 켜면 Agent가 지금 실행을 고르고, 로봇 FSM이 이동, 집기, 이동, 놓기를 실행한다">
      <defs>
        <marker id="exec-ink" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0L10 5L0 10z" class="f-ink" />
        </marker>
        <marker id="exec-brand" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0L10 5L0 10z" class="f-brand" />
        </marker>
      </defs>

      <!-- 레인 -->
      <rect x="0" y="10" width="88" height="80" class="s-panel" />
      <text x="44" y="55" class="t-lane">사용자 FSM</text>
      <rect x="0" y="110" width="88" height="80" class="s-panel" />
      <text x="44" y="155" class="t-lane">Agent</text>
      <rect x="0" y="210" width="88" height="80" class="s-panel" />
      <text x="44" y="255" class="t-lane">로봇 FSM</text>
      <path d="M100 100H688M100 200H688" class="l-grid" />

      <!-- 사용자 FSM -->
      <rect x="110" y="34" width="84" height="32" rx="16" class="s-tint" />
      <text x="152" y="55" class="t-pill">음수 중</text>
      <path d="M196 50H268" class="l-ink" marker-end="url(#exec-ink)" />
      <text x="232" y="42" class="t-edge">자리 떠남</text>
      <text x="232" y="64" class="t-edge f-cap">타이머 시작</text>
      <rect x="272" y="34" width="84" height="32" rx="16" class="s-tint" />
      <text x="314" y="55" class="t-pill">음수 중</text>
      <path d="M358 50H446" class="l-brand" marker-end="url(#exec-brand)" />
      <text x="402" y="42" class="t-edge">TV 켜짐</text>
      <text x="402" y="64" class="t-edge f-brand">Agent 호출</text>
      <rect x="450" y="34" width="104" height="32" rx="16" class="s-tint" />
      <text x="502" y="55" class="t-pill">TV 시청 중</text>

      <!-- Agent -->
      <path d="M402 70V124" class="l-brand" marker-end="url(#exec-brand)" />
      <text x="410" y="98" class="t-edge t-start f-brand">컵 치우기</text>
      <rect x="190" y="128" width="420" height="44" class="s-paper" />
      <text x="262" y="155" class="t-pill">실행 타이밍 판단</text>
      <rect x="350" y="138" width="80" height="24" rx="12" class="s-brand" />
      <text x="390" y="155" class="t-chip f-on">지금 실행</text>
      <rect x="440" y="138" width="80" height="24" rx="12" class="s-paper" />
      <text x="480" y="155" class="t-chip">추가 관찰</text>
      <rect x="530" y="138" width="64" height="24" rx="12" class="s-paper" />
      <text x="562" y="155" class="t-chip">대기</text>

      <!-- 로봇 FSM -->
      <rect x="110" y="234" width="68" height="32" rx="16" class="s-paper" />
      <text x="144" y="255" class="t-pill">대기</text>
      <path d="M180 250H368" class="l-brand" marker-end="url(#exec-brand)" />
      <path d="M390 172V230" class="l-brand" marker-end="url(#exec-brand)" />
      <text x="398" y="204" class="t-edge t-start f-brand">계획 실행</text>
      <g class="t-pill f-on">
        <rect x="372" y="234" width="60" height="32" rx="16" class="s-ink" />
        <text x="402" y="255" class="f-on">이동</text>
        <rect x="444" y="234" width="60" height="32" rx="16" class="s-ink" />
        <text x="474" y="255" class="f-on">집기</text>
        <rect x="516" y="234" width="60" height="32" rx="16" class="s-ink" />
        <text x="546" y="255" class="f-on">이동</text>
        <rect x="588" y="234" width="60" height="32" rx="16" class="s-ink" />
        <text x="618" y="255" class="f-on">놓기</text>
      </g>
      <path d="M432 250H442" class="l-ink" marker-end="url(#exec-ink)" />
      <path d="M504 250H514" class="l-ink" marker-end="url(#exec-ink)" />
      <path d="M576 250H586" class="l-ink" marker-end="url(#exec-ink)" />
      <text x="660" y="255" class="t-edge t-start f-brand">완료</text>
    </svg>
    <figcaption>실행 시점. 사용자가 자리를 떠도 타이머만 걸고, TV를 켜고 앉는 순간 Agent가 지금 실행을 골라 로봇이 컵을 치운다.</figcaption>
  </figure>
</template>
