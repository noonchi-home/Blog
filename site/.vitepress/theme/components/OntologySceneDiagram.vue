<!-- 슬라이드 9 (Ontology-Constrained Scene Graph Generation)를 간략하게 그린 벡터 -->
<template>
  <figure class="np-diagram">
    <svg viewBox="0 0 688 336" role="img" aria-label="온톨로지로 제약한 장면그래프 생성: 사진 5장을 VLM이 온톨로지 단어로만 읽어 (주어, 관계, 대상, 장소) 묶음을 내고, 이것이 장면그래프가 된다">
      <defs>
        <marker id="onto-ink" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0L10 5L0 10z" class="f-ink" />
        </marker>
        <marker id="onto-brand" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0L10 5L0 10z" class="f-brand" />
        </marker>
      </defs>

      <!-- 온톨로지 O = (C, R) -->
      <rect x="0" y="0" width="688" height="120" class="s-panel" />
      <text x="12" y="20" class="t-head">온톨로지 O = (C, R)</text>

      <rect x="12" y="32" width="180" height="56" class="s-paper-brand" />
      <rect x="12" y="32" width="180" height="22" class="s-brand" />
      <text x="102" y="48" class="t-chip f-on">사람</text>
      <text x="22" y="76" class="t-body">장소</text>

      <rect x="254" y="32" width="180" height="56" class="s-paper-brand" />
      <rect x="254" y="32" width="180" height="22" class="s-mid" />
      <text x="344" y="48" class="t-chip f-on">물건</text>
      <text x="264" y="76" class="t-body">장소 · 내용물</text>

      <rect x="496" y="32" width="180" height="56" class="s-paper-brand" />
      <rect x="496" y="32" width="180" height="22" class="s-sec" />
      <text x="586" y="48" class="t-chip f-on">가구 · 가전</text>
      <text x="506" y="76" class="t-body">장소 · 켜짐/꺼짐</text>

      <path d="M192 62H250" class="l-ink" marker-end="url(#onto-ink)" />
      <text x="221" y="56" class="t-edge f-brand">접촉</text>
      <path d="M434 62H492" class="l-ink" marker-end="url(#onto-ink)" />
      <text x="463" y="56" class="t-edge f-brand">위치</text>
      <path d="M102 88V106H586V92" class="l-ink" fill="none" marker-end="url(#onto-ink)" />
      <text x="344" y="101" class="t-edge f-brand">자세</text>

      <!-- (a) 입력 사진 5장 -->
      <rect x="0" y="196" width="80" height="56" class="s-paper-grid" />
      <rect x="6" y="202" width="80" height="56" class="s-paper-grid" />
      <rect x="12" y="208" width="80" height="56" class="s-paper-grid" />
      <rect x="18" y="214" width="80" height="56" class="s-pale" />
      <text x="58" y="246" class="t-small f-cap">최신 사진</text>
      <text x="49" y="290" class="t-edge f-cap">사진 5장 · 2초 간격</text>
      <path d="M100 242H116" class="l-ink" marker-end="url(#onto-ink)" />

      <!-- (b) 온톨로지로 제약한 VLM -->
      <path d="M120 198L200 214V270L120 286Z" class="s-tint" />
      <text x="160" y="240" class="t-state f-brand">VLM</text>
      <text x="160" y="258" class="t-small f-cap">Qwen3-VL-9B</text>
      <path d="M160 120V200" class="l-brand" marker-end="url(#onto-brand)" />
      <text x="168" y="158" class="t-edge t-start f-brand">O의 단어로만 답하라</text>
      <path d="M202 242H218" class="l-ink" marker-end="url(#onto-ink)" />

      <!-- 출력 (s, r, o, ℓ) -->
      <rect x="222" y="196" width="200" height="92" class="s-paper" />
      <text x="234" y="216" class="t-head">출력 (s, r, o, ℓ)</text>
      <text x="234" y="238" class="t-body">(사람, <tspan class="f-brand">앉아 있다</tspan>, 소파, 거실)</text>
      <text x="234" y="256" class="t-body">(사람, <tspan class="f-brand">입에 대고 있다</tspan>, 컵, 거실)</text>
      <text x="234" y="274" class="t-body">(책, <tspan class="f-brand">위에 있다</tspan>, 소파, 거실)</text>
      <path d="M424 242H446" class="l-ink" marker-end="url(#onto-ink)" />

      <!-- (c) 장면그래프 G_t -->
      <rect x="450" y="140" width="238" height="196" class="s-paper-grid" />
      <text x="462" y="160" class="t-head">장면그래프 G<tspan baseline-shift="sub" font-size="9">t</tspan></text>

      <path d="M554 207L497 272" class="l-ink" marker-end="url(#onto-ink)" />
      <text x="518" y="232" class="t-small t-end f-brand">입에 대고 있다</text>
      <path d="M566 207L624 272" class="l-ink" marker-end="url(#onto-ink)" />
      <text x="602" y="232" class="t-small t-start f-brand">앉아 있다</text>

      <circle cx="560" cy="200" r="9" class="s-brand" />
      <text x="574" y="196" class="t-edge t-start">사람1</text>
      <text x="574" y="209" class="t-small t-start f-cap">장소 = 거실</text>

      <circle cx="490" cy="280" r="9" class="s-mid" />
      <text x="490" y="304" class="t-edge">컵1</text>
      <text x="490" y="318" class="t-small f-cap">내용물 = 있음</text>

      <circle cx="630" cy="280" r="9" class="s-sec" />
      <text x="630" y="304" class="t-edge">소파1</text>
      <text x="630" y="318" class="t-small f-cap">장소 = 거실</text>
    </svg>
    <figcaption>온톨로지로 제약한 장면그래프 생성. VLM은 최근 사진을 온톨로지의 단어로만 읽고, 그 결과가 장면그래프가 된다.</figcaption>
  </figure>
</template>
