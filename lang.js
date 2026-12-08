<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>내쓰만 — 내가 쓰려고 만든 앱</title>
  <meta name="description" content="내쓰만 = 내가 쓰려고 만든 앱. 직접 쓰면서 느낀 불편함을 가볍고 실용적인 안드로이드 앱으로 해결합니다.">
  <link rel="stylesheet" as="style" crossorigin href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css" />
  <style>
    :root {
      --bg: #f4f6fb;
      --surface: #ffffff;
      --dark-bg: #0b1120;
      --dark-surface: #131c31;
      --text: #0f172a;
      --text-sub: #475569;
      --text-muted: #64748b;
      --border: #e2e8f0;
      --primary: #2563eb;
      --primary-hover: #1d4ed8;
      --accent: #38bdf8;
      --radius-lg: 24px;
      --radius-md: 14px;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    html {
      scroll-behavior: smooth;
    }

    body {
      font-family: "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", sans-serif;
      background-color: var(--bg);
      color: var(--text);
      line-height: 1.65;
      word-break: keep-all;
      -webkit-font-smoothing: antialiased;
    }

    .container {
      max-width: 1000px;
      margin: 0 auto;
      padding: 0 24px;
    }

    /* 상단 네비게이션 */
    .navbar {
      position: sticky;
      top: 0;
      z-index: 50;
      background: rgba(11, 17, 32, 0.88);
      backdrop-filter: blur(12px);
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    }

    .nav-inner {
      min-height: 64px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
    }

    /* 왼쪽 상단: 내쓰만 = 내가 쓰려고 만든 앱 */
    .brand-formula {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      text-decoration: none;
      flex-shrink: 1;
      min-width: 0;
    }

    .brand-pill {
      font-size: 13.5px;
      font-weight: 800;
      color: #ffffff;
      background: linear-gradient(135deg, #2563eb, #0ea5e9);
      padding: 4px 10px;
      border-radius: 999px;
      letter-spacing: -0.01em;
      white-space: nowrap;
      box-shadow: 0 2px 10px rgba(37, 99, 235, 0.35);
    }

    .brand-eq {
      color: #7dd3fc;
      font-weight: 700;
      font-size: 14px;
    }

    .brand-meaning {
      color: #f1f5f9;
      font-size: 14.5px;
      font-weight: 600;
      letter-spacing: -0.02em;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .nav-right {
      display: flex;
      align-items: center;
      gap: 24px;
      flex-shrink: 0;
    }

    .nav-links {
      display: flex;
      gap: 22px;
      list-style: none;
    }

    .nav-links a {
      color: #cbd5e1;
      text-decoration: none;
      font-size: 14px;
      font-weight: 500;
      transition: color 0.15s ease;
    }

    .nav-links a:hover {
      color: #ffffff;
    }

    /* 국기 이미지 포함 커스텀 언어 드롭다운 (PC/모바일 공통 국기 표시) */
    .lang-dropdown {
      position: relative;
      flex-shrink: 0;
    }

    .lang-btn {
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(255, 255, 255, 0.16);
      color: #f1f5f9;
      padding: 0 12px;
      height: 34px;
      border-radius: 999px;
      font-size: 12.5px;
      font-weight: 600;
      display: inline-flex;
      align-items: center;
      gap: 7px;
      cursor: pointer;
      transition: all 0.15s ease;
      font-family: inherit;
    }

    .lang-btn:hover {
      background: rgba(255, 255, 255, 0.15);
      border-color: rgba(255, 255, 255, 0.28);
      color: #ffffff;
    }

    .lang-btn img,
    .lang-option img {
      width: 18px;
      height: 13px;
      border-radius: 2px;
      object-fit: cover;
      flex-shrink: 0;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.28);
    }

    .lang-arrow {
      font-size: 9px;
      color: #94a3b8;
      margin-left: 1px;
      transition: transform 0.15s ease;
    }

    .lang-dropdown.open .lang-arrow {
      transform: rotate(180deg);
    }

    .lang-menu {
      display: none;
      position: absolute;
      top: calc(100% + 8px);
      right: 0;
      min-width: 154px;
      background: #131c31;
      border: 1px solid rgba(255, 255, 255, 0.14);
      border-radius: 14px;
      padding: 6px;
      box-shadow: 0 18px 40px rgba(0, 0, 0, 0.45);
      z-index: 120;
    }

    .lang-dropdown.open .lang-menu {
      display: block;
    }

    .lang-option {
      width: 100%;
      border: none;
      background: transparent;
      color: #e2e8f0;
      display: flex;
      align-items: center;
      gap: 9px;
      padding: 8px 10px;
      border-radius: 9px;
      font-size: 13px;
      font-weight: 500;
      font-family: inherit;
      cursor: pointer;
      text-align: left;
      white-space: nowrap;
      transition: background 0.12s ease, color 0.12s ease;
    }

    .lang-option:hover {
      background: rgba(255, 255, 255, 0.08);
      color: #ffffff;
    }

    .lang-option.selected {
      background: rgba(37, 99, 235, 0.32);
      color: #93c5fd;
      font-weight: 700;
    }

    /* 히어로 섹션 */
    .hero {
      background-color: var(--dark-bg);
      background-image:
        radial-gradient(circle at 18% 20%, rgba(37, 99, 235, 0.3), transparent 45%),
        radial-gradient(circle at 82% 75%, rgba(56, 189, 248, 0.2), transparent 45%);
      color: #ffffff;
      padding: 84px 0 108px;
      position: relative;
      overflow: hidden;
    }

    .hero-content {
      max-width: 720px;
    }

    .hero-badge {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 6px 14px;
      border-radius: 999px;
      background: rgba(56, 189, 248, 0.12);
      border: 1px solid rgba(56, 189, 248, 0.28);
      color: #7dd3fc;
      font-size: 12.5px;
      font-weight: 600;
      letter-spacing: 0.04em;
      margin-bottom: 24px;
    }

    .hero h1 {
      font-size: clamp(32px, 5vw, 48px);
      font-weight: 800;
      line-height: 1.24;
      letter-spacing: -0.03em;
      margin-bottom: 20px;
    }

    .hero h1 .hl {
      background: linear-gradient(90deg, #60a5fa, #38bdf8);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .hero p {
      color: #94a3b8;
      font-size: 17px;
      line-height: 1.72;
      margin-bottom: 34px;
      max-width: 580px;
    }

    .hero-actions {
      display: flex;
      gap: 12px;
      flex-wrap: wrap;
    }

    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 12px 20px;
      border-radius: 12px;
      font-size: 14.5px;
      font-weight: 600;
      text-decoration: none;
      border: none;
      cursor: pointer;
      transition: all 0.18s ease;
    }

    .btn-sm {
      padding: 10px 15px;
      font-size: 13.5px;
      border-radius: 10px;
    }

    .btn-primary {
      background: var(--primary);
      color: #ffffff;
      box-shadow: 0 8px 20px rgba(37, 99, 235, 0.28);
    }

    .btn-primary:hover {
      background: var(--primary-hover);
      transform: translateY(-1px);
    }

    .btn-soft {
      background: #eff6ff;
      color: var(--primary);
      border: 1px solid #bfdbfe;
    }

    .btn-soft:hover {
      background: #dbeafe;
    }

    .btn-ghost-dark {
      background: rgba(255, 255, 255, 0.08);
      color: #e2e8f0;
      border: 1px solid rgba(255, 255, 255, 0.14);
    }

    .btn-ghost-dark:hover {
      background: rgba(255, 255, 255, 0.14);
    }

    .btn-secondary {
      background: #f1f5f9;
      color: #334155;
      border: 1px solid #e2e8f0;
    }

    .btn-secondary:hover {
      background: #e2e8f0;
    }

    /* 메인 영역 */
    main {
      margin-top: -44px;
      padding-bottom: 80px;
      position: relative;
      z-index: 10;
    }

    /* 대표 앱 쇼케이스 카드 */
    .featured-card {
      background: var(--surface);
      border: 1px solid rgba(226, 232, 240, 0.9);
      border-radius: var(--radius-lg);
      padding: 36px;
      box-shadow: 0 20px 50px rgba(15, 23, 42, 0.08);
      display: grid;
      grid-template-columns: 1.15fr 0.85fr;
      gap: 36px;
      align-items: center;
      margin-bottom: 48px;
    }

    .status-pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 12px;
      font-weight: 700;
      color: #059669;
      background: #ecfdf5;
      padding: 5px 11px;
      border-radius: 999px;
      margin-bottom: 18px;
      width: fit-content;
    }

    .status-pill::before {
      content: "";
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: #10b981;
    }

    .status-pill.testing {
      color: #b45309;
      background: #fffbeb;
      border: 1px solid #fde68a;
    }

    .status-pill.testing::before {
      background: #f59e0b;
    }

    .app-title-row {
      display: flex;
      align-items: center;
      gap: 16px;
      margin-bottom: 16px;
    }

    .app-icon-box {
      width: 60px;
      height: 60px;
      border-radius: 16px;
      background: #ffffff;
      border: 1px solid #e2e8f0;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      box-shadow: 0 8px 18px rgba(15, 23, 42, 0.08);
      overflow: hidden;
    }

    .app-icon-box img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    .icon-fallback {
      display: none;
      width: 100%;
      height: 100%;
      align-items: center;
      justify-content: center;
      color: #ffffff;
    }

    .icon-fallback.unit {
      background: linear-gradient(135deg, #0ea5e9, #2563eb);
    }

    .icon-fallback.minigame {
      background: linear-gradient(135deg, #8b5cf6, #ec4899);
    }

    .app-name {
      font-size: 24px;
      font-weight: 800;
      letter-spacing: -0.02em;
      line-height: 1.25;
    }

    .app-card .app-name {
      font-size: 20px;
    }

    .app-category {
      font-size: 13.5px;
      color: var(--text-muted);
      margin-top: 2px;
    }

    .app-desc {
      color: var(--text-sub);
      font-size: 15.5px;
      margin-bottom: 22px;
    }

    .app-card .app-desc {
      font-size: 14.5px;
      margin-bottom: 18px;
    }

    .feature-list {
      list-style: none;
      display: grid;
      gap: 10px;
      margin-bottom: 28px;
    }

    .app-card .feature-list {
      gap: 8px;
      margin-bottom: 22px;
    }

    .feature-list li {
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 14.5px;
      color: #334155;
      font-weight: 500;
    }

    .app-card .feature-list li {
      font-size: 13.8px;
    }

    .check-icon {
      width: 20px;
      height: 20px;
      border-radius: 50%;
      background: #eff6ff;
      color: var(--primary);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .card-actions {
      display: flex;
      align-items: center;
      gap: 10px;
      flex-wrap: wrap;
    }

    /* 출시 예정 앱 2열 그리드 */
    .upcoming-section {
      margin-bottom: 56px;
    }

    .apps-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 24px;
    }

    .app-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      padding: 28px;
      box-shadow: 0 12px 32px rgba(15, 23, 42, 0.05);
      display: flex;
      flex-direction: column;
      transition: transform 0.18s ease, box-shadow 0.18s ease;
    }

    .app-card:hover {
      transform: translateY(-3px);
      box-shadow: 0 16px 36px rgba(15, 23, 42, 0.08);
    }

    .app-card .card-actions {
      margin-top: auto;
      padding-top: 6px;
    }

    /* 출시 예정 앱 스크린샷 미니 썸네일 스트립 */
    .mini-preview-wrap {
      display: none;
      margin-bottom: 20px;
    }

    .mini-preview-wrap.visible {
      display: block;
    }

    .mini-preview-label {
      font-size: 12px;
      font-weight: 600;
      color: var(--text-muted);
      margin-bottom: 8px;
    }

    .mini-thumbs {
      display: flex;
      gap: 10px;
      overflow-x: auto;
      padding-bottom: 4px;
    }

    .mini-thumb-btn {
      width: 68px;
      height: 120px;
      border-radius: 10px;
      overflow: hidden;
      border: 1px solid #cbd5e1;
      background: #0f172a;
      padding: 0;
      cursor: zoom-in;
      flex-shrink: 0;
      transition: transform 0.15s ease, border-color 0.15s ease;
    }

    .mini-thumb-btn:hover {
      transform: translateY(-2px);
      border-color: var(--primary);
    }

    .mini-thumb-btn img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    /* 우측 실제 스크린샷 스마트폰 프레임 */
    .mockup-stage {
      background: linear-gradient(145deg, #eff6ff 0%, #e0f2fe 100%);
      border-radius: 20px;
      padding: 28px 20px 22px;
      border: 1px solid #dbeafe;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      position: relative;
    }

    .phone-carousel {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 12px;
      width: 100%;
    }

    .phone-frame {
      width: 100%;
      max-width: 230px;
      background: #0f172a;
      padding: 8px;
      border-radius: 30px;
      box-shadow: 0 20px 38px rgba(15, 23, 42, 0.18), 0 0 0 1px rgba(255, 255, 255, 0.12) inset;
      position: relative;
    }

    .phone-screen {
      position: relative;
      border-radius: 22px;
      overflow: hidden;
      background: #1e293b;
      cursor: zoom-in;
      min-height: 360px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .phone-screen img {
      display: block;
      width: 100%;
      height: auto;
      max-height: 450px;
      object-fit: cover;
      transition: opacity 0.22s ease, transform 0.25s ease;
    }

    .phone-screen:hover img {
      transform: scale(1.015);
    }

    .screen-fallback {
      display: none;
      padding: 24px 16px;
      text-align: center;
      color: #94a3b8;
      font-size: 12.5px;
      line-height: 1.5;
    }

    .slide-nav-btn {
      display: none;
      width: 34px;
      height: 34px;
      border-radius: 50%;
      border: 1px solid #cbd5e1;
      background: rgba(255, 255, 255, 0.92);
      color: #1e293b;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      flex-shrink: 0;
      box-shadow: 0 4px 12px rgba(15, 23, 42, 0.08);
      transition: all 0.15s ease;
    }

    .slide-nav-btn:hover {
      background: #ffffff;
      color: var(--primary);
      border-color: var(--primary);
      transform: scale(1.05);
    }

    .slide-nav-btn.visible {
      display: inline-flex;
    }

    .slide-dots {
      display: none;
      align-items: center;
      justify-content: center;
      gap: 7px;
      margin-top: 16px;
    }

    .slide-dots.visible {
      display: flex;
    }

    .slide-dot {
      width: 7px;
      height: 7px;
      border-radius: 999px;
      border: none;
      background: #94a3b8;
      opacity: 0.45;
      cursor: pointer;
      padding: 0;
      transition: all 0.2s ease;
    }

    .slide-dot.active {
      width: 20px;
      background: var(--primary);
      opacity: 1;
    }

    .zoom-hint {
      margin-top: 12px;
      font-size: 12px;
      font-weight: 500;
      color: var(--text-muted);
      display: inline-flex;
      align-items: center;
      gap: 5px;
    }

    /* 스크린샷 확대 모달 */
    .lightbox {
      position: fixed;
      inset: 0;
      z-index: 150;
      background: rgba(11, 17, 32, 0.88);
      backdrop-filter: blur(8px);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 24px;
    }

    .lightbox.open {
      display: flex;
    }

    .lightbox-inner {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 16px;
      max-width: 92vw;
      max-height: 90vh;
    }

    .lightbox-img {
      max-width: 82vw;
      max-height: 86vh;
      border-radius: 18px;
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45);
      display: block;
    }

    .lightbox-close {
      position: fixed;
      top: 20px;
      right: 24px;
      width: 42px;
      height: 42px;
      border-radius: 50%;
      border: 1px solid rgba(255, 255, 255, 0.2);
      background: rgba(15, 23, 42, 0.7);
      color: #ffffff;
      font-size: 22px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background 0.15s ease;
    }

    .lightbox-close:hover {
      background: rgba(255, 255, 255, 0.18);
    }

    /* 섹션 공통 헤더 */
    .section-head {
      margin-bottom: 24px;
    }

    .section-eyebrow {
      font-size: 12.5px;
      font-weight: 700;
      color: var(--primary);
      letter-spacing: 0.08em;
      text-transform: uppercase;
      margin-bottom: 6px;
    }

    .section-title {
      font-size: 24px;
      font-weight: 800;
      letter-spacing: -0.02em;
    }

    /* 소개 3열 그리드 */
    .values-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 20px;
      margin-bottom: 56px;
    }

    .value-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 18px;
      padding: 26px;
      transition: transform 0.18s ease, box-shadow 0.18s ease;
    }

    .value-card:hover {
      transform: translateY(-3px);
      box-shadow: 0 12px 28px rgba(15, 23, 42, 0.06);
    }

    .value-icon {
      width: 42px;
      height: 42px;
      border-radius: 12px;
      background: #eff6ff;
      color: var(--primary);
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 16px;
    }

    .value-card h3 {
      font-size: 16.5px;
      font-weight: 700;
      margin-bottom: 8px;
    }

    .value-card p {
      font-size: 14px;
      color: var(--text-sub);
    }

    /* 다음 앱 예고 슬림 배너 */
    .upcoming-banner {
      background: linear-gradient(135deg, #1e293b, #0f172a);
      color: #ffffff;
      border-radius: 18px;
      padding: 24px 28px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      flex-wrap: wrap;
      margin-bottom: 48px;
    }

    .upcoming-banner h3 {
      font-size: 16.5px;
      font-weight: 700;
      margin-bottom: 4px;
    }

    .upcoming-banner p {
      font-size: 14px;
      color: #94a3b8;
    }

    .upcoming-tag {
      font-size: 12px;
      font-weight: 700;
      color: #7dd3fc;
      background: rgba(56, 189, 248, 0.14);
      border: 1px solid rgba(56, 189, 248, 0.25);
      padding: 6px 14px;
      border-radius: 999px;
      white-space: nowrap;
    }

    /* 문의 섹션 */
    .contact-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 20px;
      padding: 32px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 20px;
      flex-wrap: wrap;
    }

    .contact-card h2 {
      font-size: 20px;
      font-weight: 800;
      margin-bottom: 6px;
    }

    .contact-card p {
      font-size: 14.5px;
      color: var(--text-sub);
    }

    .contact-actions {
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
    }

    /* 푸터 */
    footer {
      border-top: 1px solid var(--border);
      padding: 32px 0 40px;
      color: var(--text-muted);
      font-size: 13.5px;
    }

    .footer-inner {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 12px;
    }

    .footer-links {
      display: flex;
      flex-wrap: wrap;
      gap: 14px 18px;
    }

    .footer-links a {
      color: var(--text-muted);
      text-decoration: none;
    }

    .footer-links a:hover {
      color: var(--text);
    }

    /* 반응형 (태블릿/모바일) */
    @media (max-width: 820px) {
      .featured-card {
        grid-template-columns: 1fr;
        padding: 26px;
      }
      .apps-grid {
        grid-template-columns: 1fr;
      }
      .values-grid {
        grid-template-columns: 1fr;
      }
      .nav-links {
        display: none;
      }
      .hero {
        padding: 64px 0 88px;
      }
      .phone-frame {
        max-width: 215px;
      }
    }

    @media (max-width: 480px) {
      .brand-pill {
        font-size: 12px;
        padding: 3px 8px;
      }
      .brand-eq,
      .brand-meaning {
        font-size: 12.5px;
      }
      .lang-btn {
        padding: 0 10px;
        font-size: 12px;
      }
    }
  </style>
</head>
<body>

  <!-- 상단 네비게이션 -->
  <nav class="navbar">
    <div class="container nav-inner">
      <a href="#" class="brand-formula">
        <span class="brand-pill" data-i18n="brandPill">내쓰만</span>
        <span class="brand-eq">=</span>
        <span class="brand-meaning" data-i18n="brandMeaning">내가 쓰려고 만든 앱</span>
      </a>

      <div class="nav-right">
        <ul class="nav-links">
          <li><a href="#apps" data-i18n="navApps">앱</a></li>
          <li><a href="#about" data-i18n="navAbout">소개</a></li>
          <li><a href="#contact" data-i18n="navContact">문의</a></li>
        </ul>

        <!-- PC/모바일 공통 국기 이미지 드롭다운 -->
        <div class="lang-dropdown" id="langDropdown">
          <button type="button" class="lang-btn" id="langDropdownBtn" aria-haspopup="listbox" aria-expanded="false">
            <img id="currentLangFlag" src="https://flagcdn.com/w40/kr.png" alt="KR">
            <span id="currentLangLabel">한국어</span>
            <span class="lang-arrow">▼</span>
          </button>
          <div class="lang-menu" id="langMenu" role="listbox"></div>
        </div>
      </div>
    </div>
  </nav>

  <!-- 히어로 배너 -->
  <header class="hero">
    <div class="container">
      <div class="hero-content">
        <div class="hero-badge">INDIE ANDROID APPS</div>

        <h1 data-i18n-html="heroTitle">
          <span class="hl">내</span>가 <span class="hl">쓰</span>려고 <span class="hl">만</span>들었기에,<br>군더더기 없이 편합니다.
        </h1>

        <p data-i18n="heroDesc">
          일상에서 직접 쓰며 느낀 불편함을 하나씩 해결합니다. 꼭 필요한 기능만 담아 누구나 가볍게 쓸 수 있는 안드로이드 앱을 만듭니다.
        </p>

        <div class="hero-actions">
          <a href="#apps" class="btn btn-primary" data-i18n="heroExplore">앱 둘러보기</a>
          <a href="#contact" class="btn btn-ghost-dark" data-i18n="heroContact">문의하기</a>
        </div>
      </div>
    </div>
  </header>

  <main class="container">
    <!-- 대표 출시 앱 쇼케이스 -->
    <section id="apps" class="featured-card">
      <div>
        <div class="status-pill" data-i18n="statusReleased">Google Play 정식 출시</div>

        <div class="app-title-row">
          <div class="app-icon-box">
            <img src="images/exchange-icon.png" alt="내쓰만 환율계산기">
          </div>
          <div>
            <h2 class="app-name" data-i18n="exchangeName">내쓰만 환율계산기</h2>
            <div class="app-category" data-i18n="exchangeCat">금융 · 실생활 유틸리티</div>
          </div>
        </div>

        <p class="app-desc" data-i18n="exchangeDesc">
          해외여행, 직구, 일상 속에서 내가 바로 쓰려고 만든 환율 계산기입니다. 필요한 환율 확인과 계산을 가장 빠르고 직관적으로 끝낼 수 있도록 군더더기 없이 설계했습니다.
        </p>

        <ul class="feature-list">
          <li>
            <span class="check-icon">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
            </span>
            <span data-i18n="exchangeFeat1">최대 7개국 실시간 환율 동시 계산</span>
          </li>
          <li>
            <span class="check-icon">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
            </span>
            <span data-i18n="exchangeFeat2">팁·수수료 계산기 및 내 환율 직접 입력 지원</span>
          </li>
          <li>
            <span class="check-icon">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
            </span>
            <span data-i18n="exchangeFeat3">지출을 바로 기록하는 여행가계부 포함</span>
          </li>
        </ul>

        <div class="card-actions">
          <a href="https://play.google.com/store/apps/details?id=com.easy.currencycalc2026" class="btn btn-primary" target="_blank" rel="noopener">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M3.609 1.814L13.792 12 3.61 22.186a1.75 1.75 0 0 1-.61-1.335V3.149c0-.517.224-.998.609-1.335zm11.24 11.24l2.742 2.742-11.22 6.384 8.478-9.126zm3.74-3.74l2.31 1.314c.84.478.84 1.666 0 2.144l-2.31 1.314-2.99-2.386 2.99-2.386zM6.371 1.82l11.22 6.384-2.742 2.742L6.371 1.82z"/></svg>
            <span>Google Play</span>
          </a>
          <a href="privacy-currency.html" class="btn btn-secondary" data-i18n="privacyBtn">개인정보처리방침</a>
        </div>
      </div>

      <!-- 우측 실제 앱 스크린샷 영역 -->
      <div class="mockup-stage">
        <div class="phone-carousel">
          <button type="button" class="slide-nav-btn" id="prevSlideBtn" aria-label="이전 스크린샷">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
          </button>

          <div class="phone-frame">
            <div class="phone-screen" id="phoneScreen">
              <img id="screenImg" src="images/exchange-1.png" alt="내쓰만 환율계산기 스크린샷">
              <div class="screen-fallback" id="screenFallback">
                <code>images/exchange-1.png</code><br>스크린샷을 업로드해 주세요.
              </div>
            </div>
          </div>

          <button type="button" class="slide-nav-btn" id="nextSlideBtn" aria-label="다음 스크린샷">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
          </button>
        </div>

        <div class="slide-dots" id="slideDots"></div>

        <div class="zoom-hint" id="zoomHint">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
          <span data-i18n="zoomHint">클릭하여 크게 보기</span>
        </div>
      </div>
    </section>

    <!-- 출시 예정 (비공개 테스트 중) -->
    <section id="upcoming" class="upcoming-section">
      <div class="section-head">
        <div class="section-eyebrow">CLOSED TESTING</div>
        <h2 class="section-title" data-i18n="upcomingTitle">출시 예정</h2>
      </div>

      <div class="apps-grid">
        <!-- 내쓰만 단위계산기 -->
        <article class="app-card">
          <div class="status-pill testing" data-i18n="statusTesting">비공개 테스트</div>

          <div class="app-title-row">
            <div class="app-icon-box">
              <img src="images/unit-icon.png" alt="내쓰만 단위계산기" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
              <div class="icon-fallback unit" aria-hidden="true">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"/><path d="m14.5 12.5 2-2"/><path d="m11.5 9.5 2-2"/><path d="m8.5 6.5 2-2"/><path d="m17.5 15.5 2-2"/></svg>
              </div>
            </div>
            <div>
              <h3 class="app-name" data-i18n="unitName">내쓰만 단위계산기</h3>
              <div class="app-category" data-i18n="unitCat">도구 · 실생활 유틸리티</div>
            </div>
          </div>

          <p class="app-desc" data-i18n="unitDesc">
            길이, 무게, 넓이, 온도 등 일상과 작업에 자주 쓰이는 단위를 번거로운 검색 없이 빠르고 깔끔하게 변환할 수 있는 단위 계산기입니다.
          </p>

          <ul class="feature-list">
            <li>
              <span class="check-icon">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              </span>
              <span data-i18n="unitFeat1">자주 쓰는 생활·업무 단위 실시간 동시 변환</span>
            </li>
            <li>
              <span class="check-icon">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              </span>
              <span data-i18n="unitFeat2">카테고리별 입력값 유지 및 간편 초기화 지원</span>
            </li>
            <li>
              <span class="check-icon">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              </span>
              <span data-i18n="unitFeat3">켜자마자 바로 계산하는 가볍고 직관적인 화면</span>
            </li>
          </ul>

          <div class="mini-preview-wrap" id="unitPreviewWrap">
            <div class="mini-preview-label" data-i18n="miniPreviewLabel">미리보기 (클릭하여 확대)</div>
            <div class="mini-thumbs" id="unitThumbs"></div>
          </div>

          <div class="card-actions">
            <a href="mailto:seongseok1111@gmail.com?subject=%5B%EB%82%B4%EC%93%B0%EB%A7%8C%20%EB%8B%A8%EC%9C%84%EA%B3%84%EC%82%B0%EA%B8%B0%5D%20%EB%B9%84%EA%B3%B5%EA%B0%9C%20%ED%85%8C%EC%8A%A4%ED%8A%B8%20%EC%B0%B8%EC%97%AC%20%EB%AC%B8%EC%9D%98" class="btn btn-soft btn-sm" data-i18n="joinTestBtn">테스터 참여 문의</a>
            <a href="privacy-unit.html" class="btn btn-secondary btn-sm" data-i18n="privacyBtn">개인정보처리방침</a>
          </div>
        </article>

        <!-- 내쓰만 미니게임 -->
        <article class="app-card">
          <div class="status-pill testing" data-i18n="statusTesting">비공개 테스트</div>

          <div class="app-title-row">
            <div class="app-icon-box">
              <img src="images/minigame-icon.png" alt="내쓰만 미니게임" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
              <div class="icon-fallback minigame" aria-hidden="true">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="6" y1="11" x2="10" y2="11"/><line x1="8" y1="9" x2="8" y2="13"/><line x1="15" y1="12" x2="15.01" y2="12"/><line x1="18" y1="10" x2="18.01" y2="10"/><path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z"/></svg>
              </div>
            </div>
            <div>
              <h3 class="app-name" data-i18n="minigameName">내쓰만 미니게임</h3>
              <div class="app-category" data-i18n="minigameCat">캐주얼 · 미니게임 모음</div>
            </div>
          </div>

          <p class="app-desc" data-i18n="minigameDesc">
            잠깐의 틈새 시간에 부담 없이 꺼내 즐길 수 있도록 여러 가지 캐주얼 미니게임을 하나의 가벼운 앱에 모았습니다.
          </p>

          <ul class="feature-list">
            <li>
              <span class="check-icon">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              </span>
              <span data-i18n="minigameFeat1">오목, 포션 분류, 첨탑 쌓기 등 다양한 미니게임 수록</span>
            </li>
            <li>
              <span class="check-icon">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              </span>
              <span data-i18n="minigameFeat2">복잡한 로딩 없이 한 앱에서 바로 골라 즐기는 플레이</span>
            </li>
            <li>
              <span class="check-icon">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              </span>
              <span data-i18n="minigameFeat3">직관적인 규칙과 손에 익는 쾌적한 조작감</span>
            </li>
          </ul>

          <div class="mini-preview-wrap" id="minigamePreviewWrap">
            <div class="mini-preview-label" data-i18n="miniPreviewLabel">미리보기 (클릭하여 확대)</div>
            <div class="mini-thumbs" id="minigameThumbs"></div>
          </div>

          <div class="card-actions">
            <a href="mailto:seongseok1111@gmail.com?subject=%5B%EB%82%B4%EC%93%B0%EB%A7%8C%20%EB%AF%B8%EB%8B%88%EA%B2%8C%EC%9E%84%5D%20%EB%B9%84%EA%B3%B5%EA%B0%9C%20%ED%85%8C%EC%8A%A4%ED%8A%B8%20%EC%B0%B8%EC%97%AC%20%EB%AC%B8%EC%9D%98" class="btn btn-soft btn-sm" data-i18n="joinTestBtn">테스터 참여 문의</a>
            <a href="privacy-minigame.html" class="btn btn-secondary btn-sm" data-i18n="privacyBtn">개인정보처리방침</a>
          </div>
        </article>
      </div>
    </section>

    <!-- 소개 섹션 -->
    <section id="about">
      <div class="section-head">
        <div class="section-eyebrow">ABOUT</div>
        <h2 class="section-title" data-i18n="aboutTitle">군더더기 없이, 딱 필요한 만큼만</h2>
      </div>

      <div class="values-grid">
        <div class="value-card">
          <div class="value-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
          </div>
          <h3 data-i18n="val1Title">열자마자 바로 쓰는 빠른 실행</h3>
          <p data-i18n="val1Desc">
            복잡한 회원가입이나 불필요한 로딩은 넣지 않습니다. 앱을 열자마자 원하는 기능을 바로 쓸 수 있게 만듭니다.
          </p>
        </div>

        <div class="value-card">
          <div class="value-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>
          </div>
          <h3 data-i18n="val2Title">불필요한 메뉴를 뺀 깔끔한 화면</h3>
          <p data-i18n="val2Desc">
            직접 사용하면서 불편했던 버튼 위치와 불필요한 메뉴를 과감히 덜어내고, 꼭 필요한 정보만 보기 좋게 정돈합니다.
          </p>
        </div>

        <div class="value-card">
          <div class="value-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          </div>
          <h3 data-i18n="val3Title">직접 쓰며 계속 다듬는 완성도</h3>
          <p data-i18n="val3Desc">
            만들어 두고 끝내지 않습니다. 직접 쓰며 발견한 개선점과 사용자 피드백을 꾸준히 반영해 완성도를 높입니다.
          </p>
        </div>
      </div>
    </section>

    <!-- 차기작 슬림 배너 -->
    <div class="upcoming-banner">
      <div>
        <h3 data-i18n="upcomingBannerTitle">새로운 '내쓰만' 앱도 준비하고 있습니다</h3>
        <p data-i18n="upcomingBannerDesc">
          출시 예정 앱들의 정식 공개와 함께, 일상에 꼭 필요한 새 유틸리티도 순차적으로 선보일 예정입니다.
        </p>
      </div>
      <span class="upcoming-tag">IN DEVELOPMENT</span>
    </div>

    <!-- 문의 섹션 -->
    <section id="contact" class="contact-card">
      <div>
        <h2 data-i18n="contactTitle">문의 및 지원</h2>
        <p data-i18n="contactDesc">
          앱 사용 중 오류 제보나 개선 아이디어, 테스트 참여 문의가 있다면 언제든 메일로 보내주세요.
        </p>
      </div>
      <div class="contact-actions">
        <a href="mailto:seongseok1111@gmail.com" class="btn btn-primary" data-i18n="sendEmailBtn">이메일 보내기</a>
        <button type="button" class="btn btn-secondary" id="copyEmailBtn" data-i18n="copyEmailBtn">주소 복사</button>
      </div>
    </section>
  </main>

  <footer>
    <div class="container footer-inner">
      <div>&copy; 2026 내쓰만 · SEONGSEOK. All rights reserved.</div>
      <div class="footer-links">
        <a href="privacy-currency.html" data-i18n="footerCurrencyPrivacy">환율계산기 방침</a>
        <a href="privacy-unit.html" data-i18n="footerUnitPrivacy">단위계산기 방침</a>
        <a href="privacy-minigame.html" data-i18n="footerMinigamePrivacy">미니게임 방침</a>
        <a href="mailto:seongseok1111@gmail.com">seongseok1111@gmail.com</a>
      </div>
    </div>
  </footer>

  <!-- 스크린샷 확대 보기 모달 -->
  <div class="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="스크린샷 크게 보기">
    <button type="button" class="lightbox-close" id="lightboxClose" aria-label="닫기">&times;</button>
    <div class="lightbox-inner">
      <button type="button" class="slide-nav-btn" id="lbPrevBtn" aria-label="이전 스크린샷">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
      </button>
      <img src="" alt="앱 스크린샷 확대" class="lightbox-img" id="lightboxImg">
      <button type="button" class="slide-nav-btn" id="lbNextBtn" aria-label="다음 스크린샷">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
      </button>
    </div>
  </div>

  <!-- 11개 언어 데이터 (반드시 메인 스크립트보다 먼저 로드) -->
  <script src="lang.js?v=2"></script>

  <script>
    // ==================== [11개 언어 전환 & 국기 커스텀 드롭다운] ====================
    const SITE_LANGS = window.SITE_LANGS || [
      { code: "ko", flag: "kr", label: "한국어" },
      { code: "en", flag: "us", label: "English" }
    ];
    const SITE_I18N = window.SITE_I18N || {};

    const langDropdown = document.getElementById("langDropdown");
    const langDropdownBtn = document.getElementById("langDropdownBtn");
    const langMenu = document.getElementById("langMenu");
    const currentLangFlag = document.getElementById("currentLangFlag");
    const currentLangLabel = document.getElementById("currentLangLabel");

    let currentLang = "ko";

    function flagFallbackSvg(code) {
      const label = String(code || "??").slice(0, 2).toUpperCase();
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="36" height="26" viewBox="0 0 36 26"><rect width="36" height="26" rx="4" fill="#334155"/><text x="18" y="17" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="700" fill="#e2e8f0">${label}</text></svg>`;
      return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
    }

    function detectInitialLang() {
      try {
        const saved = localStorage.getItem("site_lang");
        if (saved && SITE_I18N[saved]) return saved;
      } catch (e) {}

      const nav = (navigator.language || "ko").toLowerCase();
      if (nav.includes("zh-tw") || nav.includes("zh-hk") || nav.includes("zh-mo") || nav.includes("zh-hant")) {
        return SITE_I18N["zh-TW"] ? "zh-TW" : "ko";
      }
      const shortCode = nav.split("-")[0];
      if (shortCode === "in" && SITE_I18N.id) return "id";
      if (SITE_I18N[shortCode]) return shortCode;
      return SITE_I18N.en ? "en" : "ko";
    }

    function renderLangMenu() {
      langMenu.innerHTML = "";
      SITE_LANGS.forEach((item) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "lang-option" + (item.code === currentLang ? " selected" : "");
        btn.setAttribute("role", "option");
        btn.setAttribute("aria-selected", item.code === currentLang ? "true" : "false");

        const img = document.createElement("img");
        img.src = `https://flagcdn.com/w40/${item.flag}.png`;
        img.alt = item.flag.toUpperCase();
        img.onerror = function () {
          this.onerror = null;
          this.src = flagFallbackSvg(item.flag);
        };

        const span = document.createElement("span");
        span.textContent = item.label;

        btn.appendChild(img);
        btn.appendChild(span);
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          applyLanguage(item.code);
          closeLangMenu();
        });
        langMenu.appendChild(btn);
      });

      const activeItem = SITE_LANGS.find((l) => l.code === currentLang) || SITE_LANGS[0];
      currentLangFlag.onerror = function () {
        this.onerror = null;
        this.src = flagFallbackSvg(activeItem.flag);
      };
      currentLangFlag.src = `https://flagcdn.com/w40/${activeItem.flag}.png`;
      currentLangFlag.alt = activeItem.flag.toUpperCase();
      currentLangLabel.textContent = activeItem.label;
    }

    function applyLanguage(lang) {
      const dict = SITE_I18N[lang] || SITE_I18N.ko;
      if (!dict) return;

      currentLang = SITE_I18N[lang] ? lang : "ko";
      document.documentElement.lang = currentLang;
      if (dict.pageTitle) document.title = dict.pageTitle;

      try {
        localStorage.setItem("site_lang", currentLang);
      } catch (e) {}

      document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        if (dict[key] !== undefined) el.textContent = dict[key];
      });

      document.querySelectorAll("[data-i18n-html]").forEach((el) => {
        const key = el.getAttribute("data-i18n-html");
        if (dict[key] !== undefined) el.innerHTML = dict[key];
      });

      renderLangMenu();
    }

    function closeLangMenu() {
      langDropdown.classList.remove("open");
      langDropdownBtn.setAttribute("aria-expanded", "false");
    }

    langDropdownBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = langDropdown.classList.toggle("open");
      langDropdownBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    document.addEventListener("click", closeLangMenu);

    // ==================== [이메일 원클릭 복사] ====================
    const copyBtn = document.getElementById("copyEmailBtn");
    copyBtn.addEventListener("click", async () => {
      const dict = SITE_I18N[currentLang] || SITE_I18N.ko || {};
      try {
        await navigator.clipboard.writeText("seongseok1111@gmail.com");
        copyBtn.textContent = dict.copiedText || "복사 완료!";
        setTimeout(() => {
          const latestDict = SITE_I18N[currentLang] || SITE_I18N.ko || {};
          copyBtn.textContent = latestDict.copyEmailBtn || "주소 복사";
        }, 1800);
      } catch (e) {
        window.location.href = "mailto:seongseok1111@gmail.com";
      }
    });

    // ==================== [이미지 존재 여부 확인 & 공용 라이트박스] ====================
    function checkImage(src) {
      return new Promise((resolve) => {
        const img = new Image();
        img.onload = () => resolve(src);
        img.onerror = () => resolve(null);
        img.src = src;
      });
    }

    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightboxImg");
    const lightboxClose = document.getElementById("lightboxClose");
    const lbPrevBtn = document.getElementById("lbPrevBtn");
    const lbNextBtn = document.getElementById("lbNextBtn");

    let lbSlides = [];
    let lbIndex = 0;

    function openLightbox(slideList, startIndex) {
      if (!slideList || !slideList.length) return;
      lbSlides = slideList;
      lbIndex = startIndex || 0;
      lightboxImg.src = lbSlides[lbIndex];

      const hasMulti = lbSlides.length > 1;
      lbPrevBtn.classList.toggle("visible", hasMulti);
      lbNextBtn.classList.toggle("visible", hasMulti);

      lightbox.classList.add("open");
      document.body.style.overflow = "hidden";
    }

    function moveLightbox(delta) {
      if (lbSlides.length <= 1) return;
      lbIndex = (lbIndex + delta + lbSlides.length) % lbSlides.length;
      lightboxImg.src = lbSlides[lbIndex];
    }

    function closeLightbox() {
      lightbox.classList.remove("open");
      document.body.style.overflow = "";
    }

    lbPrevBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      moveLightbox(-1);
    });
    lbNextBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      moveLightbox(1);
    });
    lightboxClose.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeLangMenu();
        if (lightbox.classList.contains("open")) closeLightbox();
      }
      if (!lightbox.classList.contains("open")) return;
      if (e.key === "ArrowLeft") moveLightbox(-1);
      if (e.key === "ArrowRight") moveLightbox(1);
    });

    // ==================== [대표 앱 스크린샷 갤러리] ====================
    const exchangeCandidates = [
      "images/exchange-1.png",
      "images/exchange-2.png",
      "images/exchange-3.png",
      "images/exchange-4.png",
      "images/exchange-5.png"
    ];

    const screenImg = document.getElementById("screenImg");
    const screenFallback = document.getElementById("screenFallback");
    const phoneScreen = document.getElementById("phoneScreen");
    const prevBtn = document.getElementById("prevSlideBtn");
    const nextBtn = document.getElementById("nextSlideBtn");
    const dotsWrap = document.getElementById("slideDots");
    const zoomHint = document.getElementById("zoomHint");

    let exchangeSlides = [];
    let currentIndex = 0;

    function updateSlide(index) {
      if (!exchangeSlides.length) return;
      currentIndex = (index + exchangeSlides.length) % exchangeSlides.length;
      screenImg.style.opacity = "0.35";
      setTimeout(() => {
        screenImg.src = exchangeSlides[currentIndex];
        screenImg.style.opacity = "1";
      }, 90);

      dotsWrap.querySelectorAll(".slide-dot").forEach((dot, idx) => {
        dot.classList.toggle("active", idx === currentIndex);
      });
    }

    async function initExchangeGallery() {
      const results = await Promise.all(exchangeCandidates.map(checkImage));
      exchangeSlides = results.filter(Boolean);

      if (exchangeSlides.length === 0) {
        screenImg.style.display = "none";
        screenFallback.style.display = "block";
        zoomHint.style.display = "none";
        phoneScreen.style.cursor = "default";
        return;
      }

      screenImg.src = exchangeSlides[0];
      screenImg.style.display = "block";
      screenFallback.style.display = "none";

      if (exchangeSlides.length > 1) {
        prevBtn.classList.add("visible");
        nextBtn.classList.add("visible");
        dotsWrap.classList.add("visible");

        dotsWrap.innerHTML = "";
        exchangeSlides.forEach((_, idx) => {
          const dot = document.createElement("button");
          dot.type = "button";
          dot.className = "slide-dot" + (idx === 0 ? " active" : "");
          dot.setAttribute("aria-label", `${idx + 1}번 스크린샷`);
          dot.addEventListener("click", () => updateSlide(idx));
          dotsWrap.appendChild(dot);
        });
      }
    }

    prevBtn.addEventListener("click", () => updateSlide(currentIndex - 1));
    nextBtn.addEventListener("click", () => updateSlide(currentIndex + 1));

    phoneScreen.addEventListener("click", () => {
      openLightbox(exchangeSlides, currentIndex);
    });

    let touchStartX = 0;
    phoneScreen.addEventListener("touchstart", (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    phoneScreen.addEventListener("touchend", (e) => {
      if (exchangeSlides.length <= 1) return;
      const diff = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(diff) > 40) {
        updateSlide(diff < 0 ? currentIndex + 1 : currentIndex - 1);
      }
    }, { passive: true });

    // ==================== [출시 예정 앱 미니 스크린샷 자동 감지] ====================
    async function initMiniGallery(prefix, thumbsId, wrapId, altText) {
      const candidates = [1, 2, 3, 4, 5].map((n) => `images/${prefix}-${n}.png`);
      const found = (await Promise.all(candidates.map(checkImage))).filter(Boolean);
      if (!found.length) return;

      const wrap = document.getElementById(wrapId);
      const thumbs = document.getElementById(thumbsId);
      thumbs.innerHTML = "";

      found.forEach((src, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "mini-thumb-btn";
        btn.setAttribute("aria-label", `${altText} ${idx + 1}`);
        const img = document.createElement("img");
        img.src = src;
        img.alt = `${altText} ${idx + 1}`;
        btn.appendChild(img);
        btn.addEventListener("click", () => openLightbox(found, idx));
        thumbs.appendChild(btn);
      });

      wrap.classList.add("visible");
    }

    // 초기화 실행
    applyLanguage(detectInitialLang());
    initExchangeGallery();
    initMiniGallery("unit", "unitThumbs", "unitPreviewWrap", "내쓰만 단위계산기 스크린샷");
    initMiniGallery("minigame", "minigameThumbs", "minigamePreviewWrap", "내쓰만 미니게임 스크린샷");
  </script>

</body>
</html>
