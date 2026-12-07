---
navbar: false
aside: false
outline: false
---

<script setup>
import { withBase } from 'vitepress'

// 시연 영상: 유튜브 영상 ID만 넣으면 블로그 안 플레이어가 바뀐다
// 예) https://youtu.be/abc123XYZ00 -> 'abc123XYZ00'
const demoVideoId = 'k5W0V0jIbH0'
</script>

<div class="np-cover">
  <img class="np-cover-title" :src="withBase('/blog/cover-wordmark.svg')" alt="NOONCHI">
</div>

<div class="np-head">
  <img class="np-icon" :src="withBase('/brand/header-icon.png')" alt="NOONCHI 아이콘">
  <h1 class="np-title">Agentic FSM <span class="np-title-small">for</span> Proactive Home Robot</h1>
  <div class="np-quotes">
    <blockquote><p>LG CLOiD가 선제적으로 사용자를 도울 수 있도록 하는 의사결정 에이전트</p></blockquote>
  </div>
</div>

## Introduction

<div class="np-callout">
<div>

CLOiD가 **사용자의 눈치**를 봅니다<br>
**집에 거주하는 사용자 상태**를 FSM으로 따라가고, 상태가 변하는 순간에 **선제적으로** 돕습니다<br>
CLOiD는 **온톨로지**로 장면을 읽어 **사용자의 상태를 추적**하고, 도와야 할 때를 **스스로 판단해 먼저** 움직입니다

</div>
</div>

<figure class="np-figure">
  <img :src="withBase('/blog/poster-2026-12-03.png')" alt="NOONCHI 포스터: 집 안 디지털 트윈 위의 사용자 FSM 상태와 컵 치우기 전이">
</figure>

## Demo Video

<div v-if="demoVideoId" class="np-video">
  <iframe :src="'https://www.youtube-nocookie.com/embed/' + demoVideoId + '?rel=0'" title="NOONCHI 시연 영상" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>
<div v-else class="np-video np-video-empty">
  <span class="np-video-play" aria-hidden="true"></span>
  <span>시연 영상 준비 중</span>
</div>

<div class="np-band">Github Link</div>

<a class="np-bookmark" href="https://github.com/noonchi-home" target="_blank" rel="noreferrer">
  <span class="np-bookmark-thumb"><img :src="withBase('/brand/mascot.png')" alt=""></span>
  <span class="np-bookmark-body">
    <svg class="np-gh" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>
    <strong>noonchi-home</strong>
    <span>NOONCHI Core, 대시보드, Android 앱, 디지털 트윈, 블로그 저장소</span>
    <span class="np-bookmark-url">https://github.com/noonchi-home</span>
  </span>
</a>

<div class="np-links">
<div>
<div class="np-band">Presentation</div>
<div class="np-slides">
<a class="np-slide" href="https://www.figma.com/slides/HHTAZa23NhMIv4gPB71u2k/NOONCHI-PPT?node-id=22-4" target="_blank" rel="noreferrer">
  <img :src="withBase('/blog/slides-cover.png')" alt="NOONCHI 발표 자료 표지 (한국어)">
  <span class="np-slide-body">
    <svg class="np-figma" viewBox="0 0 38 57" aria-hidden="true"><path fill="#1abcfe" d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z"/><path fill="#0acf83" d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z"/><path fill="#ff7262" d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z"/><path fill="#f24e1e" d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z"/><path fill="#a259ff" d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z"/></svg>
    <strong>KOR</strong>
    <span class="np-link-muted">한국어</span>
  </span>
</a>
<a class="np-slide" href="https://www.figma.com/slides/PjI0DCPioSewr1suFoxtJc/NOONCHI_ENG_PPT" target="_blank" rel="noreferrer">
  <img :src="withBase('/blog/slides-cover.png')" alt="NOONCHI 발표 자료 표지 (English)">
  <span class="np-slide-body">
    <svg class="np-figma" viewBox="0 0 38 57" aria-hidden="true"><path fill="#1abcfe" d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z"/><path fill="#0acf83" d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z"/><path fill="#ff7262" d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z"/><path fill="#f24e1e" d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z"/><path fill="#a259ff" d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z"/></svg>
    <strong>ENG</strong>
    <span class="np-link-muted">English</span>
  </span>
</a>
</div>
</div>
<div>
<div class="np-band">Documentation</div>
<p><a class="np-file" :href="withBase('/paper/paper_Noonchi.pdf')" target="_blank" rel="noreferrer"><span class="np-pdf">PDF</span><strong>Project Paper</strong></a> <span class="np-link-muted">paper_Noonchi.pdf · 532.9KB</span></p>
</div>
</div>

## Motivation

<div class="np-gif"><img :src="withBase('/blog/user-leaves-table.gif')" alt="사용자가 식탁을 떠나는 장면"></div>

**사용자가 식탁을 떠났습니다** ... *로봇은 지금 당장 컵을 치워야 될까요?*

<div class="np-cards">
<div class="np-callout">
<div>
<div class="np-gif"><img :src="withBase('/blog/clear-now.gif')" alt="바로 치우는 장면"></div>

**바로 치운다면**

다시 물을 마시려던 사용자는 당황합니다

</div>
</div>
<div class="np-callout">
<div>
<div class="np-gif"><img :src="withBase('/blog/ask-every-time.gif')" alt="매번 묻는 장면"></div>

**매번 사용자에게 물어보면**

사용자는 반복되는 대답에 피로감을 느낍니다

</div>
</div>
</div>

NOONCHI는 이와 같은 고민에서 시작되었습니다

## Solution

<div class="np-cards">
  <div class="np-card"><span class="np-card-label">01</span><strong>Home Ontology</strong><span>VLM, FSM, 에이전트에서 사용되는 단어를 통일해 <br>별도의 변환 없이 이어지며 모든 판단에 근거가 남게 된다</span></div>
  <div class="np-card"><span class="np-card-label">02</span><strong>User FSM</strong><span>단순히 물건이 아닌 사용자의 상태를 모델링한다<br>로봇의 행동은 여기서 비롯된다</span></div>
  <div class="np-card"><span class="np-card-label">03</span><strong>Proactive Decision</strong><span>에이전트가 Scene Graph를 확인한다<br>확인한 Scene에 맞춰 사용자가 요청 하기 전에<br>어떤 시점에 어떤 방식으로 도울지 정한다</span></div>
  <div class="np-card"><span class="np-card-label">04</span><strong>Self-Reflection</strong><span>밤마다 잘못 행해진 도움을 돌아본다<br>이를 바탕으로 사용자 FSM의 조건과 타이머를 고친다</span></div>
</div>

## Overall Architecture

<figure class="np-figure">
  <img :src="withBase('/blog/architecture-overview.svg')" alt="NOONCHI 시스템 아키텍처">
</figure>

## Tech Stack

<div class="np-callout np-stack">
<div>

### AI

- **YOLO26**: 사람과 물건 감지 (Object Detection)
- **Qwen3.5-35B-A3B (FP8)**: 장면 해석과 상태·행동 추론을 함께 맡는 공용 모델
- **vLLM**: GPU 서버에서 Qwen3.5-35B-A3B를 띄워 Perception·Decision·Reflection 요청에 답하는 모델 서빙

### Communication

- **Redis Streams**: Sensing·Decision·Execution 모듈 사이 이벤트 전달
- **Tailscale**: 폰, Core, 가전을 잇는 사설 VPN
- **MCP SDK**: 에이전트와 도구 연결

### Data

- **Neo4j**: Ontology, User FSM, Robot FSM, History를 한 그래프에 저장

### Device Control

- **matter.js**: Matter 가전 제어
- **LG ThinQ**: LG 가전 연동

### Backend & Frontend

- **Node.js + TypeScript**: NOONCHI Core 서버
- **React**: 실시간 대시보드
- **three.js**: 3D 홈 디지털 트윈
- **Expo (React Native)**: Android 앱과 카메라 센서

### Cloud Infrastructure

- **AWS EC2 g6e.2xlarge**: NVIDIA L40S 48GB 모델 서버
- **Docker Compose**: 서버 배포

</div>
</div>

## Team Members

<div class="np-team np-team-detail">
<div class="np-member">

> Jeong-O Heo

<p class="np-role">Agent Runtime & Systems Integration</p>

Department of Information Systems<br>hjo0225@hanyang.ac.kr<br>https://github.com/hjo0225

</div>
<div class="np-member">

> Seokjun Park

<p class="np-role">Decision Models & Habit Learning</p>

Department of Information Systems<br>david1127@hanyang.ac.kr<br>https://github.com/seokjoon1127

</div>
<div class="np-member">

> Junhyeong Kim

<p class="np-role">Model Research & Evaluation</p>

Department of Information Systems<br>humbahumba65@hanyang.ac.kr<br>https://github.com/junhyung65

</div>
<div class="np-member">

> Jihun Shin

<p class="np-role">Perception, Devices & Infrastructure</p>

Department of Information Systems<br>	szhszh0221@gmail.com<br>https://github.com/jihoon0221

</div>
</div>
