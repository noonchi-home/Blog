<!-- 슬라이드 19 (Trigger-Driven User FSM)를 간략하게 그린 벡터 -->
<template>
  <figure class="np-diagram">
    <svg viewBox="0 0 688 420" role="img" aria-label="사용자 FSM: 장면 변화에서 Trigger 하나를 골라 음수 중, 음수 끝, TV 시청 중, TV 시청 끝 상태 사이를 전이한다">
      <defs>
        <marker id="ufsm-ink" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10z" class="f-ink" />
        </marker>
        <marker id="ufsm-brand" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10z" class="f-brand" />
        </marker>
      </defs>

      <!-- Trigger Perception: 3단계 띠 -->
      <g class="t-step">
        <rect x="0" y="12" width="208" height="38" class="s-band" />
        <text x="104" y="36">① 장면그래프 변화 ΔG</text>
        <rect x="240" y="12" width="208" height="38" class="s-band" />
        <text x="344" y="36">② LLM이 Trigger 하나 선택</text>
        <rect x="480" y="12" width="208" height="38" class="s-brand" />
        <text x="584" y="36" class="f-on">③ 현재 상태의 전이만 발화</text>
      </g>
      <path d="M210 31H236" class="l-ink" marker-end="url(#ufsm-ink)" />
      <path d="M450 31H476" class="l-ink" marker-end="url(#ufsm-ink)" />

      <!-- 상태 -->
      <circle cx="240" cy="170" r="36" class="s-brand" />
      <text x="240" y="167" class="t-state f-on">음수 중</text>
      <text x="240" y="184" class="t-small f-on">타이머 10초</text>

      <circle cx="590" cy="170" r="36" class="s-paper" />
      <text x="590" y="175" class="t-state">음수 끝</text>

      <circle cx="240" cy="330" r="36" class="s-paper" />
      <text x="240" y="327" class="t-state">TV 시청 중</text>
      <text x="240" y="344" class="t-small f-cap">타이머 5초</text>

      <circle cx="590" cy="330" r="36" class="s-paper" />
      <text x="590" y="335" class="t-state">TV 시청 끝</text>

      <!-- 음수 중 ⇄ 음수 끝 -->
      <path d="M262 141Q415 82 568 141" class="l-ink" fill="none" marker-end="url(#ufsm-ink)" />
      <text x="415" y="100" class="t-edge">Timeout <tspan class="f-brand">/ 치우기(컵)</tspan></text>
      <path d="M276 160H552" class="l-ink" marker-end="url(#ufsm-ink)" />
      <text x="415" y="152" class="t-edge">(컵, 안에 있다, 싱크대)</text>
      <path d="M554 180H278" class="l-ink" marker-end="url(#ufsm-ink)" />
      <text x="415" y="198" class="t-edge">(사람, 입에 대고 있다, 컵)</text>

      <!-- 음수 중의 타이머 고리 -->
      <path d="M206 158C166 140 166 200 206 182" class="l-brand" fill="none" marker-end="url(#ufsm-brand)" />
      <text x="160" y="164" class="t-edge t-end">자리 떠남 <tspan class="f-brand">/ 타이머 시작</tspan></text>
      <text x="160" y="182" class="t-edge t-end">돌아옴 <tspan class="f-brand">/ 타이머 정지</tspan></text>

      <!-- 음수 중 → TV 시청 중 -->
      <path d="M240 206V292" class="l-ink" marker-end="url(#ufsm-ink)" />
      <text x="252" y="244" class="t-edge t-start">TV 켜짐 [소파에 앉음]</text>
      <text x="252" y="262" class="t-edge t-start f-brand">/ 치우기(컵)</text>

      <!-- TV 시청 중 ⇄ TV 시청 끝 -->
      <path d="M276 320H552" class="l-ink" marker-end="url(#ufsm-ink)" />
      <text x="415" y="312" class="t-edge">TV 꺼짐</text>
      <path d="M554 340H278" class="l-ink" marker-end="url(#ufsm-ink)" />
      <text x="415" y="358" class="t-edge">TV 켜짐 [소파에 앉음]</text>
      <path d="M262 359Q415 412 568 359" class="l-ink" fill="none" marker-end="url(#ufsm-ink)" />
      <text x="415" y="404" class="t-edge">Timeout <tspan class="f-brand">/ 끄기(TV)</tspan></text>

      <!-- TV 시청 중의 타이머 고리 -->
      <path d="M206 318C166 300 166 360 206 342" class="l-brand" fill="none" marker-end="url(#ufsm-brand)" />
      <text x="160" y="333" class="t-edge t-end">자리 떠남 <tspan class="f-brand">/ 타이머 5초</tspan></text>
    </svg>
    <figcaption>사용자 FSM. 장면이 바뀌면 LLM이 Trigger 하나를 고르고, 현재 상태에서 나가는 전이만 실행된다.</figcaption>
  </figure>
</template>
