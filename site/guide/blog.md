---
navbar: false
aside: false
outline: false
---

<script setup>
import { withBase } from 'vitepress'
</script>

<div class="np-cover">
  <img class="np-cover-title" :src="withBase('/blog/cover-wordmark.svg')" alt="NOONCHI">
</div>

<div class="np-head">
  <img class="np-icon" :src="withBase('/brand/header-icon.png')" alt="NOONCHI 아이콘">
  <h1 class="np-title"><img class="np-title-mark" :src="withBase('/blog/title-wordmark.svg')" alt="NOONCHI"></h1>
  <div class="np-quotes">
    <blockquote><p>Agentic FSM for Proactive Home Robot<br>시키기 전에 알아채는 홈 로봇.</p></blockquote>
    <blockquote><p>홈 로봇 온톨로지로 <strong>사용자 FSM</strong>을 따라가고<br>에이전트가 사건과 맥락으로 로봇의 행동을 정한다</p></blockquote>
  </div>
  <p class="np-meta">LG전자 × 한양대학교 · 소프트웨어공학 26-2 · Team Blitz</p>
</div>

## 들어가며

거주자가 식탁을 떠났습니다. *로봇은 지금 컵을 치워도 될까요?*

<div class="np-cards">
<div class="np-callout">
<span class="np-callout-icon">🏃</span>
<div>

**바로 치우면**

거주자가 다시 쓰려던 컵까지 가져갈 수 있습니다.

</div>
</div>
<div class="np-callout">
<span class="np-callout-icon">🙋</span>
<div>

**매번 물으면**

무언가 정리할 때마다 거주자가 답해야 합니다.

</div>
</div>
</div>

<div class="np-callout">
<span class="np-callout-icon">💡</span>
<div>

**로봇은 무엇을 스스로 확인하고, 언제 거주자에게 물어야 할까?**

눈치(NOONCHI)는 LG의 홈 로봇 클로이드(CLOiD)를 위한 의사결정 시스템 프로토타입입니다. 로봇이나 물건이 아니라 **그 집에 사는 사람의 상태**를 FSM으로 따라가고, 상태가 바뀌는 순간에 먼저 돕습니다.

</div>
</div>

## 소개

<figure class="np-figure">
  <img :src="withBase('/blog/poster-2026-12-03.png')" alt="NOONCHI 포스터: 집 안 디지털 트윈 위의 사용자 FSM 상태와 컵 치우기 전이">
  <figcaption>집의 디지털 트윈 위에 거주자의 상태(마시기, TV 보기, 설거지)와, 전이에 붙은 할 일(컵 치우기)을 표시한 포스터.</figcaption>
</figure>

아래는 참고를 위한 자료입니다.

<div class="np-band">Github Link</div>

<a class="np-bookmark" href="https://github.com/noonchi-home" target="_blank" rel="noreferrer">
  <span class="np-bookmark-thumb"><img :src="withBase('/brand/mascot.png')" alt=""></span>
  <span class="np-bookmark-body">
    <svg class="np-gh" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>
    <strong>noonchi-home</strong>
    <span>NOONCHI Core, 대시보드, Android 앱, 디지털 트윈, 위키 저장소</span>
    <span class="np-bookmark-url">https://github.com/noonchi-home</span>
  </span>
</a>

<div class="np-links">
<div>
<div class="np-band">Presentation</div>
<p class="np-link-muted">발표 자료 준비 중</p>
</div>
<div>
<div class="np-band">Documentation</div>
<p><a class="np-file" :href="withBase('/submission-b/specification.pdf')" target="_blank" rel="noreferrer"><span class="np-pdf">PDF</span><strong>Project Paper</strong></a> <span class="np-link-muted">specification.pdf · 51.9KB</span></p>
</div>
</div>

## 프로젝트 동기

눈치는 네 가지 생각 위에 만들었습니다.

<div class="np-cards">
  <div class="np-card"><span class="np-card-label">01</span><strong>홈 로봇 온톨로지</strong><span>VLM, FSM, 에이전트가 같은 낱말을 써서 번역 없이 이어지고, 모든 판단에 근거가 남는다.</span></div>
  <div class="np-card"><span class="np-card-label">02</span><strong>사용자 FSM</strong><span>로봇이나 물건이 아니라 거주자의 상태를 모델링하고, 로봇의 행동은 여기서 나온다.</span></div>
  <div class="np-card"><span class="np-card-label">03</span><strong>선제적 판단</strong><span>에이전트가 장면 그래프를 읽고, 요청 전에 언제 어떻게 도울지 정하며 상황에 맞춘다.</span></div>
  <div class="np-card"><span class="np-card-label">04</span><strong>자기 반성</strong><span>밤마다 잘못된 도움을 돌아보고 사용자 FSM의 조건과 타이머를 고친다.</span></div>
</div>

<div class="np-callout">
<span class="np-callout-icon">☕</span>
<div>

**컵 예시.** 거주자가 식탁에서 마시는 동안 사용자 FSM은 *마시기*에 있습니다. 거주자가 떠나면 타이머가 시작되고 에이전트는 뒤에서 치우기 계획을 준비합니다. 소파에 앉아 TV를 켜면 FSM이 *TV 보기*로 넘어가고 컵을 바로 치웁니다. 타이머 안에 돌아오면 계획을 버립니다. 로봇이 가는 도중에 컵을 다시 들면 로봇은 멈추고, 그날 밤 같은 실수를 하지 않도록 사용자 FSM을 고칩니다.

</div>
</div>

### 기존 연구와 무엇이 다른가

<div class="np-cards">
<div class="np-callout">
<span class="np-callout-icon">😕</span>
<div>

**As-Is**

- **Action Genome:** 23만 장을 손으로 라벨링해 새 환경마다 다시 라벨링해야 하고, 출력이 행동 이름뿐이라 *언제* 도울지 모른다.
- **SLaTe-PRO:** 물건 위치로 쓸 물건을 예측해, 식사가 길어지면 아직 쓰는 물건을 치우고 불확실할 때마다 묻는다.
- **기존 로봇:** 명령과 센서 값만 알고, 습관이 바뀌면 개발자가 규칙을 고쳐야 한다.
- **LLM 에이전트:** 실행 전 확인이 프롬프트 규칙에 달려 있고, 실행 사이에 배우는 것이 없다.

</div>
</div>
<div class="np-callout">
<span class="np-callout-icon">😊</span>
<div>

**To-Be (눈치)**

- **홈 로봇 온톨로지**로 새 라벨 없이 가벼운 VLM만으로 장면을 해석한다.
- 루틴을 배우는 대상을 **물건에서 사용자 FSM으로** 옮긴다.
- **사용자 상태가 바뀌는 순간**에 돕는다.
- 실행 전에 다시 확인하고 상황이 바뀌면 취소하며, **야간 반성**으로 습관을 배운다.

</div>
</div>
</div>

## 시스템 아키텍처

눈치 시스템은 다음과 같은 흐름으로 동작합니다. 폰과 GPU 서버가 사설망으로 이어져 로봇 한 대를 대신합니다. NOONCHI Core는 로봇의 온보드 호스트처럼 로컬에서 돌고, 시각·추론 모델만 클라우드에서 돕니다.

<figure class="np-figure">
  <img :src="withBase('/blog/architecture-overview.png')" alt="NOONCHI 시스템 아키텍처">
  <figcaption>Sensor(폰) → Tailscale → NOONCHI Core(Sensing · Decision · Execution) ↔ EC2의 Vision·Reasoning 모델</figcaption>
</figure>

<div class="np-cards np-cards-toc">
  <div class="np-card"><span class="np-card-label">Android · ARCore · WebXR</span><strong>Sensor</strong><span>클로이드의 눈. 프레임과 6DoF 자세를 함께 보낸다</span></div>
  <div class="np-card"><span class="np-card-label">Tailscale VPN</span><strong>Network</strong><span>폰, 코어, 가전을 외부와 닫힌 사설망으로 연결</span></div>
  <div class="np-card"><span class="np-card-label">YOLO26 · Qwen3-VL-9B</span><strong>Vision models</strong><span>사람·물건 검출, 온톨로지 장면 그래프 작성</span></div>
  <div class="np-card"><span class="np-card-label">Qwen3.5-27B</span><strong>Reasoning model</strong><span>낮에는 판단, 밤에는 반성</span></div>
  <div class="np-card"><span class="np-card-label">AWS EC2 g6e.2xlarge</span><strong>GPU server</strong><span>NVIDIA L40S 48GB에서 모델 호스팅</span></div>
  <div class="np-card"><span class="np-card-label">Matter · LG ThinQ</span><strong>Actuator</strong><span>클로이드와 가전. 시제품에서는 사람이 폰 지시를 따른다</span></div>
</div>

### Sensor

- ARCore가 카메라와 IMU를 합쳐(VIO) 폰의 6DoF 자세를 미터 단위로 추적합니다.
- Android Chrome의 WebXR이 프레임마다 자세와 투영 행렬을 함께 보내, 사진 속 컵을 집 좌표에 놓을 수 있습니다.

### NOONCHI Core

- Node.js의 **Sensing Module · Decision Agent · Execution Module**이 **Redis Streams**로 사건을 주고받습니다.
- **World State**는 지금 장면 그래프의 인스턴스(person1, cup1, sofa1, …)와 속성, 관계, 마지막 확인 시각을 담습니다.
- **Neo4j**는 Ontology, User FSM, Robot FSM, History를 그래프 하나에 담아, 상태·전이·근거가 온톨로지의 노드를 함께 씁니다.

### Actuator

- Execution Module이 로봇 FSM 단계를 실행하고 **Matter**와 **LG ThinQ**로 가전을 제어합니다.
- 시제품에서는 로봇의 팔과 바퀴 대신 사람이 폰의 지시를 따릅니다.

## 주요 기능

### 🧩 온톨로지로 묶은 장면 그래프

<div class="np-feature">
<div><span class="np-step">VLM 입력</span></div>
<div class="np-callout"><div>

Qwen3-VL-9B는 2초 간격으로 찍은 최근 사진 5장과 *"최신 사진에서 보이는 것만, 온톨로지 낱말로만 답하라"*는 지시를 받고, (주어, 관계, 대상, 장소) 묶음으로 답합니다.

</div></div>
</div>

<div class="np-feature">
<div><span class="np-step">온톨로지</span></div>
<div class="np-callout"><div>

사람(위치), 물건(위치·내용물), 가구·가전(위치·보이는 상태·신호 상태) 세 클래스와 그 사이의 관계를 고정합니다.

</div></div>
</div>

| 관계 | 사이 | 값 |
|---|---|---|
| **contact** | 사람 → 물건 | holding, holding to mouth |
| **spatial** | 물건 → 가구·가전 | on, in |
| **posture** | 사람 → 가구 | sitting on, lying on, standing on |

<div class="np-feature">
<div><span class="np-step">장면 그래프</span></div>
<div class="np-callout"><div>

VLM의 답 한 줄이 노드와 관계가 되어 장면 그래프를 이룹니다.

</div></div>
</div>

```text
(person, sitting on, sofa, living room)       person1 --sitting on--> sofa1
(person, holding to mouth, cup, living room)  person1 --holding to mouth--> cup1 [contents = filled]
(book, on, sofa, living room)                 book1 --on--> sofa1
```

**같은 장면은 항상 같은 낱말이 됩니다.** 짧은 열거형 출력은 지연을 줄이고 환각의 여지를 줄이며, World State와 FSM 조건에 바로 들어갑니다. World State는 두 번 일치하면 관계를 더하고 세 번 놓치면 뺍니다. 시야 밖은 근거로 쓰지 않습니다.

### 🧠 FSM으로 여닫는 선제적 판단

<div class="np-feature">
<div><span class="np-step">1. Trigger 인식</span></div>
<div class="np-callout"><div>

에이전트(Qwen3.5-27B)가 직전과 지금 장면 그래프의 차이를 읽고 온톨로지 낱말로 Trigger를 붙입니다. 예: `person.location → not visible`

</div></div>
</div>

<div class="np-feature">
<div><span class="np-step">2. 사용자 FSM</span></div>
<div class="np-callout"><div>

Trigger가 거주자의 활동 FSM을 움직입니다. 전이마다 조건, 타이머, 로봇 할 일이 붙을 수 있습니다. 시작할 때는 상태를 모르므로 장면에 맞는 상태로 들어갑니다.

</div></div>
</div>

| 지금 상태 | Trigger | 다음 상태 / 할 일 |
|---|---|---|
| 마시기 | `person.location → not visible` | 마시기 / 타이머 10초 시작 |
| 마시기 | `person.location → living room` | 마시기 / 타이머 멈춤 |
| 마시기 | `Timeout` | 마시기 끝 / `clear(cup)` |
| 마시기 | `TV.signal → on` + 소파에 앉음 | TV 보기 / `clear(cup)` |
| 마시기 끝 | `(person, holding to mouth, cup)` 시작 | 마시기 |
| TV 보기 | `Timeout`(자리 비움 5초) | TV 보기 끝 / `turn_off(TV)` |

<div class="np-feature">
<div><span class="np-step">3. Task Manager</span></div>
<div class="np-callout"><div>

에이전트가 실행 시점을 정합니다. 자리를 비우면 10초 기다리며 계획을 미리 세우고, 그 안에 돌아오면 버리고, TV를 켜고 소파에 앉으면 기다리지 않고 바로 실행합니다. 모든 계획은 온톨로지 조건으로 쓰고, 단계는 로봇 FSM의 상태입니다.

</div></div>
</div>

| 필드 | 컵 치우기 |
|---|---|
| 목표 | `(cup1, in, sink)` |
| 사전 조건 | `cup1.contents = empty` · `person.location = not visible` |
| 단계 (로봇 FSM) | move → pick → move → place |
| 멈춤 조건 | `(person, holding, cup1)` 시작 |

### 🌙 밤마다 스스로 고치는 기억

<div class="np-callout">
<span class="np-callout-icon">🌙</span>
<div>

밤마다 에이전트는 그날의 기록(Trigger와 실행 결과)과 오늘의 사용자 FSM을 받아 **내일의 사용자 FSM**을 씁니다.

1. **에피소드 나누기** — 장면 그래프 변화를 상태별로 자른다.
2. **어긋남 찾기** — FSM이 낸 행동과 실제로 일어난 일을 비교한다.
3. **수정안 쓰기** — 속성·관계 조건을 바꾸거나 타이머 길이를 고친다.
4. **형식 검사** — 온톨로지 밖 낱말이나 조합이 없고, 신호마다 화살표가 하나인 수정만 새 판본에 넣는다.

</div>
</div>

| 단계 | 예 |
|---|---|
| 어긋남 | `clear(cup1)` 도중 `(person, holding, cup1)` 시작 → 아직 쓰는 컵이라 취소됨 |
| 고친 FSM | `person.location → living room / Stop_Timer` 전이를 더하거나, *마시기*의 10초 타이머를 늘림 |
| 다음 날 | 거주자가 돌아오면 타이머가 멈추고 계획을 버림 → 쓰는 컵을 치우지 않음 |

## 결과

### 9B 온톨로지의 비용과 정확도

같은 영상의 사진을 줄글 또는 온톨로지 장면 그래프로 기술하고, 정답 FSM과 함께 같은 27B 에이전트에 넣어 Trigger를 뽑았습니다.

| 지표 | 27B 줄글 | 27B 온톨로지 | 9B 줄글 | **9B 온톨로지** |
|---|---:|---:|---:|---:|
| 기술 정확도 | 100.0% | 96.4% | 97.5% | **93.5%** |
| 제때 잡은 사건 (12개 중) | 8 | 3 | 7 | **9** |
| 오탐 (낮을수록 좋음) | 1 | 10 | 3 | **6** |
| 호출 비용 (27B 줄글 = 1.0) | 1.00 | 2.56 | 0.28 | **0.51** |

<div class="np-cards np-cards-toc">
  <div class="np-card"><span class="np-card-label">비용</span><strong>27B의 약 1/5</strong><span>27B 온톨로지 2.56 대 9B 온톨로지 0.51</span></div>
  <div class="np-card"><span class="np-card-label">탐지</span><strong>12개 중 9개</strong><span>27B 온톨로지(3개)보다 더 많이, 오탐은 더 적게</span></div>
  <div class="np-card"><span class="np-card-label">탑재</span><strong>약 5GB</strong><span>로봇용 Jetson Thor(128GB) 안에서 돌 수 있는 크기</span></div>
</div>

## 한계와 다음 단계

| 한계 | 다음 단계 |
|---|---|
| **실제 로봇에서 검증하지 않았다.** 이동·잡기 성공률은 재지 않았다. | **VLA·WAM 동작 모델과 연결한다.** 눈치가 정하고 로봇의 정책이 움직인다. |
| **1인 가구 데이터뿐이다.** 여러 명이 사는 집은 시험하지 않았다. | **2~4인 가구 데이터셋을 만든다.** 거주자를 구별하고 각자의 습관을 배운다. |
| **긴 입력은 검증하지 않았다.** 하루 전체를 이은 영상이 없다. | **로컬 경량 VLM으로 하루 종일 검증한다.** 실제 생활 영상으로 돌린다. |

## 프로젝트 참여 인원

<div class="np-team np-team-detail">
<div class="np-member">

> Jeong-O Heo

<p class="np-role">에이전트 런타임 · 시스템 통합</p>

메시지 버스와 World State, 눈치 서버의 목표·관리자·실행 계층을 만들고 Android 앱, AR 카메라, 3D 트윈, 가전 제어, 대시보드를 연결했습니다.

</div>
<div class="np-member">

> Seokjun Park

<p class="np-role">의사결정 모델 · 습관 학습</p>

FSM 판단과 야간 반성 로직을 개발하고, 일상 루틴 실험과 시스템 구조 문서를 정리했습니다.

</div>
<div class="np-member">

> Junhyeong Kim

<p class="np-role">모델 연구 · 평가</p>

FSM 판단 구현에 참여하고, 집 안 영상 시나리오를 시각이 붙은 모델 입력으로 만들었습니다.

</div>
<div class="np-member">

> Jihun Shin

<p class="np-role">보안 설계 · 개인정보 보호</p>

카메라 프레임 처리 통제를 설계하고, 추론 중 저장된 이미지를 감지하는 감시 도구를 만들었습니다.

</div>
</div>
