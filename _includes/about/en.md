
<style>
  /*body {*/
  /*  background-color: #ffffff;*/
  /*  font-family: -apple-system, Helvetica Neue, sans-serif;*/
  /*  color: #1d1d1f;*/
  /*  line-height: 1.6;*/
  /*}*/
  
  .section-title {
    font-size: 1.5em;
    font-weight: 600;
    color: #0071e3;
    border-bottom: 1px solid #d2d2d7;
    padding-bottom: 8px;
    margin: 40px 0 20px;
  }
  
  .paper-card {
    background: #fff;
    border-radius: 16px;
    padding: 24px;
    box-shadow: 0 8px 30px rgba(0, 113, 227, 0.1), /* 默认蓝色光晕 */
                0 0 20px rgba(191, 90, 242, 0.05), /* 紫色微光 */
                0 4px 10px rgba(0, 0, 0, 0.05); /* 底端阴影 */
    transition: transform 0.2s ease, box-shadow 0.2s ease;
    position: relative;
    margin-bottom: 30px;
    width: 100%;
    display: flex;
    align-items: center;
    gap: 20px;
  }
  
  .paper-card:hover {
    transform: scale(1.02);
    box-shadow: 0 12px 40px rgba(0, 113, 227, 0.15), /* 增强蓝色悬停光晕 */
                0 0 25px rgba(191, 90, 242, 0.1),
                0 6px 15px rgba(0, 0, 0, 0.1);
  }
  
  .purple-card {
    box-shadow: 0 8px 30px rgba(107, 35, 142, 0.15), /* 更浓郁的紫色光晕 */
                0 0 20px rgba(128, 0, 128, 0.1), /* 深紫微光 */
                0 4px 10px rgba(0, 0, 0, 0.05);
  }
  
  .purple-card:hover {
    box-shadow: 0 12px 40px rgba(107, 35, 142, 0.2), /* 增强紫色悬停光晕 */
                0 0 25px rgba(128, 0, 128, 0.15),
                0 6px 15px rgba(0, 0, 0, 0.1);
  }
  
  .gold-card {
    box-shadow: 0 8px 30px rgba(184, 134, 11, 0.2), /* 更浓郁的金色光晕 */
                0 0 20px rgba(218, 165, 32, 0.15), /* 亮金微光 */
                0 4px 10px rgba(0, 0, 0, 0.05);
  }
  
  .gold-card:hover {
    box-shadow: 0 12px 40px rgba(255,215,0, 0.3), /* 增强金色悬停光晕 */
                0 0 25px rgba(218, 165, 32, 0.2),
                0 6px 15px rgba(0, 0, 0, 0.1);
  }
  .paper-card .card-image {
    flex: 0 0 300px; /* 桌面端固定宽度 */
    width: 100%; /* 响应式宽度 */
    max-width: 300px; /* 桌面端最大宽度 */
    height: auto; /* 自动调整高度 */
    object-fit: contain; /* 完整显示图片 */
    border-radius: 8px;
  }
  
  .paper-card .card-content {
    flex: 1;
  }
  
  .paper-card h4 {
    margin: 0 0 12px;
    font-size: 1.2em;
    font-weight: 500;
    color: #1d1d1f;
  }
  
  .paper-card h4 a {
    color: #1d1d1f;
    text-decoration: none;
  }
  
  .paper-card h4 a:hover {
    color: #0071e3;
    text-decoration: underline;
  }
  
  .paper-card .authors {
    
    color: #6e6e73;
    margin-bottom: 12px;
    font-size: 0.95em;
  }
  
  .paper-card .authors strong {
    font-weight: bold;
    color: #1d1d1f;
  }
  
  .paper-card .venue {
    font-style: italic;
    font-weight: 500;
    color: #515154;
    margin-bottom: 16px;
    font-size: 0.9em;
  }
  
  .paper-card .links {
    display: flex;
    gap: 12px;
    flex-wrap: wrap;
  }
  
  .paper-card .links a {
    background: #fff;
    color: #0071e3;
    padding: 6px 12px;
    border: 1px solid #d2d2d7;
    border-radius: 12px;
    text-decoration: none;
    font-size: 0.85em;
    font-weight: 500;
    transition: all 0.3s ease;
  }
  
  .paper-card .links a:hover {
    background: linear-gradient(to right, #C8AEDC, #9AB8E0, #87CDEE);
    color: #ffffff;
    border-color: transparent;
    text-shadow: none;
    filter: none;
    transition: all 0.3s ease;
  }
  
  .timeline-card {
    background: #fff;
    border-left: 4px solid #0071e3;
    border-radius: 12px;
    padding: 20px;
    margin-bottom: 20px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  }
  
  .timeline-card h4 {
    margin: 0 0 8px;
    color: #1d1d1f;
    font-weight: 500;
  }
  
  .timeline-card .date {
    font-style: italic;
    color: #6e6e73;
    font-size: 0.9em;
    margin-bottom: 8px;
  }
  
  .news ul {
    list-style: none;
    padding: 0;
    margin: 0;
    color: #1d1d1f;
  }
  
  .news ul li {
    margin-bottom: 10px;
    font-size: 0.95em;
  }
  
  details summary {
    cursor: pointer;
    color: #0071e3;
    font-weight: 500;
  }
  
  @media (max-width: 768px) {
    .paper-card {
      flex-direction: column;
      align-items: flex-start;
    }
    .paper-card .card-image {
      width: 100%;
      max-width: 100%;
      height: auto; /* 自动高度 */
      object-fit: contain; /* 完整显示 */
      margin-bottom: 15px; /* 间距 */
      flex: 0 0 auto; /* 移除固定宽度约束 */
    }
    .paper-card .card-content {
      width: 100%;
    }}

.timeline {
  position: relative;
  margin: 30px 0;
  padding-left: 25px;
  border-left: 3px solid #d4b56f;
  font-size: 15px;
  /* 固定最大高度，展开 Show more history 后在框内滚动 */
  max-height: 640px;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding-right: 8px;
  scrollbar-width: thin;
  scrollbar-color: #d4b56f transparent;
}
.timeline::-webkit-scrollbar {
  width: 6px;
}
.timeline::-webkit-scrollbar-thumb {
  background: #d4b56f;
  border-radius: 3px;
}

.timeline-item {
  position: relative;
  margin-bottom: 20px;
  padding-left: 15px;
}

.timeline-date {
  color: #333;
  font-weight: bold;
  margin-bottom: 5px;
}

.timeline-content {
  border-radius: 8px;
  line-height: 1.6em;
  padding: 10px 15px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.06);
  transition: all 0.25s ease;
  color: #333;
  background: #f4f7fc; /* 比原来更深一点的蓝底 */
}


.timeline-content a {
  color: #0056d6;
  text-decoration: none;
  font-weight: 500;
}

.timeline-content a:hover {
  text-decoration: underline;
}

/* 默认蓝圆点 */
.timeline-item::before {
  content: "";
  position: absolute;
  left: -11px;
  top: 6px;
  width: 12px;
  height: 12px;
  background-color: #0056d6;
  border-radius: 50%;
  box-shadow: 0 0 0 3px #fff;
}

/* “Show more” 按钮 */
.timeline-more summary {
  cursor: pointer;
  font-weight: 600;
  color: #d4b56f;
  margin-top: 12px;
  padding-left: 10px;
}
.timeline-more summary:hover {
  text-decoration: underline;
  color: #b68936;
}

/* 金色强调项 */
.timeline-item.gold::before {
  background-color: #d4b56f;
}

.timeline-item.gold .timeline-content {
  background: #fdf7eb; /* 更亮的淡金色 */
  /*border: 1px solid #e3cc96; !* 加一点边线对比 *!*/
 /*box-shadow: 0 8px 15px rgba(184, 134, 11, 0.2), !* 更浓郁的金色光晕 *!*/
 /*               0 0 10px rgba(218, 165, 32, 0.15), !* 亮金微光 *!*/
 /*               0 4px 5px rgba(0, 0, 0, 0.05);*/
}

.internship-alert {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 20px 0 30px;
  color: #b42318;
  font-weight: 600;
}

.internship-alert a {
  color: #b42318;
  text-decoration: underline;
}

.internship-alert .pulse-dot {
  flex: 0 0 auto;
  width: 10px;
  height: 10px;
  background: #e53935;
  border-radius: 50%;
  box-shadow: 0 0 0 rgba(229, 57, 53, 0.5);
  animation: internship-pulse 1.8s infinite;
}

@keyframes internship-pulse {
  0% { box-shadow: 0 0 0 0 rgba(229, 57, 53, 0.5); }
  70% { box-shadow: 0 0 0 9px rgba(229, 57, 53, 0); }
  100% { box-shadow: 0 0 0 0 rgba(229, 57, 53, 0); }
}

@media (prefers-reduced-motion: reduce) {
  .internship-alert .pulse-dot { animation: none; }
}
.post-container h3.pub-category {
  display: flex;
  width: fit-content;
  align-items: center;
  gap: 8px;
  margin: 44px 0 32px;
  padding: 8px 20px 10px;  /* optical centering: lowercase text sits low */
  line-height: 1.2;
  border-radius: 999px;
  background: var(--pill-bg, rgba(0, 113, 227, 0.08));
  border: 1px solid var(--pill-border, rgba(0, 113, 227, 0.22));
  color: var(--pill-text, #0058b0);
  font-size: 17px;
  font-weight: 600;
  letter-spacing: 0.2px;
}
.post-container h2 + h3.pub-category { margin-top: 18px; }
.post-container h3.pub-category {
  position: relative;
  transition: background 0.25s ease, box-shadow 0.3s ease, border-color 0.25s ease,
              transform 0.45s cubic-bezier(.34, 1.56, .64, 1);
}
.post-container h3.pub-category:hover {
  background: var(--pill-bg-hover, rgba(0, 113, 227, 0.14));
  border-color: var(--pill-border-hover, rgba(0, 113, 227, 0.5));
  box-shadow: 0 8px 22px var(--pill-glow, rgba(0, 113, 227, 0.22)), 0 0 0 4px var(--pill-ring, rgba(0, 113, 227, 0.06));
  transform: translateY(-2px) scale(1.04);
}
@media (prefers-reduced-motion: reduce) {
  .post-container h3.pub-category { transition: none; }
  .post-container h3.pub-category:hover { transform: none; }
}
.post-container .pub-note { margin: -4px 0 0; color: #6e6e73; font-size: 15px; }
.post-container .pub-note + h3.pub-category { margin-top: 18px; }
.post-container .pub-fold { margin: 0; }
.post-container .pub-fold > summary.pub-category {
  display: flex;
  width: fit-content;
  align-items: center;
  gap: 8px;
  margin: 44px 0 32px;
  padding: 8px 20px 10px;
  line-height: 1.2;
  border-radius: 999px;
  background: var(--pill-bg, rgba(0, 113, 227, 0.08));
  border: 1px solid var(--pill-border, rgba(0, 113, 227, 0.22));
  color: var(--pill-text, #0058b0);
  font-size: 17px;
  font-weight: 600;
  letter-spacing: 0.2px;
  cursor: pointer;
  list-style: none;
  user-select: none;
}
.post-container .pub-fold > summary.pub-category::-webkit-details-marker { display: none; }
.post-container .pub-fold > summary.pub-category::after {
  content: "";
  width: 7px; height: 7px;
  margin-left: 4px;
  border-right: 2px solid var(--pill-text, #0058b0);
  border-bottom: 2px solid var(--pill-text, #0058b0);
  transform: translateY(-2px) rotate(45deg);
  transition: transform 0.2s ease;
}
.post-container .pub-fold[open] > summary.pub-category::after { transform: translateY(1px) rotate(-135deg); }
.post-container .pub-fold > summary.pub-category {
  position: relative;
  transition: background 0.25s ease, box-shadow 0.3s ease, border-color 0.25s ease,
              transform 0.45s cubic-bezier(.34, 1.56, .64, 1);
}
.post-container .pub-fold > summary.pub-category:hover {
  background: var(--pill-bg-hover, rgba(0, 113, 227, 0.14));
  border-color: var(--pill-border-hover, rgba(0, 113, 227, 0.5));
  box-shadow: 0 8px 22px var(--pill-glow, rgba(0, 113, 227, 0.22)), 0 0 0 4px var(--pill-ring, rgba(0, 113, 227, 0.06));
  transform: translateY(-2px) scale(1.04);
}
.post-container .pub-fold > summary.pub-category:active { transform: translateY(0) scale(0.97); transition-duration: 0.12s; }
.post-container .pub-fold:not(.is-open) > summary.pub-category:hover::after { animation: fold-nudge 0.8s cubic-bezier(.34, 1.56, .64, 1) infinite; }
@keyframes fold-nudge { 0%,100% { transform: translateY(-2px) rotate(45deg); } 50% { transform: translateY(2px) rotate(45deg); } }
.post-container .pub-category { isolation: isolate; }
.fold-spark {
  position: absolute; pointer-events: none; z-index: 5; line-height: 1; font-weight: 400;
  text-shadow: 0 0 6px currentColor; will-change: transform, opacity;
}
.post-container .pub-fold .fold-hint {
  font-size: 12px; font-weight: 500; color: var(--pill-text, #0071e3); opacity: 0.85;
  padding-left: 10px; margin-left: 2px; border-left: 1px solid var(--pill-border, rgba(0, 113, 227, 0.25));
}
.post-container .pub-fold .fold-hint::before { content: attr(data-show); }
.post-container .pub-fold.is-open .fold-hint::before { content: attr(data-hide); }
@media (prefers-reduced-motion: reduce) {
  .post-container .pub-fold > summary.pub-category,
  .post-container .pub-fold > summary.pub-category::after { transition: none; animation: none !important; }
}
.post-container .pub-fold-body { padding: 0 24px; margin: 0 -24px; }
@media (max-width: 640px) { .post-container .pub-fold-body { padding: 0 15px; margin: 0 -15px; } }  /* never wider than the screen */
.post-container .pub-fold > summary.pub-category small {
  color: #6e6e73; font-size: 13px; font-weight: 500; line-height: 1.2;
}
.post-container h3.pub-category small {
  color: #6e6e73;
  font-size: 13px;
  font-weight: 500;
  line-height: 1.2;
}

.post-container .pub-note + .pub-fold > summary.pub-category { margin-top: 18px; }
.post-container .pub-fold.is-open > summary.pub-category:not(:hover) .fold-hint { display: none; }
/* ---- recommendation tiers: diamond > platinum > gold (star colors/frequency and hover skin; pill stays blue) ---- */
.pub-category.tier-diamond {
  --shine: rgba(255, 255, 255, 0.98);
  --shine-period: 5s;
}
.pub-category.tier-platinum {
  --shine: rgba(255, 255, 255, 0.95);
  --shine-period: 6.5s;
}
.pub-category.tier-gold {
  --shine: rgba(255, 244, 200, 0.95);
  --shine-period: 8s;
}
.post-container .pub-category .tier-gem { font-size: 0.9em; margin-right: -2px; filter: saturate(1.1); }

/* ---- hover skins (open or closed): tier prism background flowing left->right ---- */
.post-container .pub-fold > summary.pub-category[class*="tier-"]:hover {
  border: 1.5px solid transparent;
  background-image: var(--skin), var(--skin-border);
  background-origin: padding-box, border-box;
  background-clip: padding-box, border-box;
  background-size: 200% 100%, 100% 100%;
  background-repeat: repeat-x, no-repeat;
  background-position: 0% 50%, 0 0;
  color: var(--skin-text);
  box-shadow: 0 0 0 3px var(--skin-ring), 0 10px 26px var(--skin-glow), inset 0 1px 0 rgba(255, 255, 255, 0.9);
  animation: prism-flow 6s linear infinite;
}
@keyframes prism-flow { from { background-position: 0% 50%, 0 0; } to { background-position: -200% 50%, 0 0; } }
.post-container .pub-fold > summary.pub-category[class*="tier-"]:hover small { color: inherit; opacity: 0.7; }
.post-container .pub-fold > summary.pub-category[class*="tier-"]:hover .fold-hint { color: inherit; border-left-color: currentColor; }
.post-container .pub-fold > summary.pub-category[class*="tier-"]:hover::after { border-color: currentColor; }
.pub-category.tier-diamond {
  --skin: linear-gradient(90deg, #dff6ff 0%, #efe4ff 17%, #ffe1f0 33%, #fff4d1 50%, #dcfbe6 67%, #d9ecff 83%, #dff6ff 100%);
  --skin-border: conic-gradient(from 210deg, #7dd3fc, #a78bfa, #f472b6, #fcd34d, #6ee7b7, #60a5fa, #7dd3fc);
  --skin-text: #3a2d9c; --skin-ring: rgba(196, 181, 253, 0.28); --skin-glow: rgba(129, 140, 248, 0.35);
}
.pub-category.tier-platinum {
  --skin: linear-gradient(90deg, #e8fffb 0%, #c5f4ea 25%, #f4fffd 50%, #aeeedf 75%, #e8fffb 100%);
  --skin-border: conic-gradient(from 210deg, #2dd4bf, #e2e8f0, #5eead4, #94a3b8, #14b8a6, #2dd4bf);
  --skin-text: #0f5f58; --skin-ring: rgba(94, 234, 212, 0.25); --skin-glow: rgba(20, 184, 166, 0.28);
}
.pub-category.tier-gold {
  --skin: linear-gradient(90deg, #fffdf6 0%, #fbe7b0 25%, #fffaf0 50%, #f6d27a 75%, #fffdf6 100%);
  --skin-border: conic-gradient(from 210deg, #f5c542, #fffbe8, #d4a017, #fff3c4, #b8860b, #f5c542);
  --skin-text: #7a4e00; --skin-ring: rgba(253, 224, 71, 0.25); --skin-glow: rgba(217, 160, 30, 0.3);
}
@media (prefers-reduced-motion: reduce) {
  .post-container .pub-fold > summary.pub-category[class*="tier-"]:hover { animation: none; }
}

/* collapsed labels: the border ring pulses outward now and then to invite a click; all labels pulse together */
.post-container .pub-fold:not(.is-open) > summary.pub-category[class*="tier-"]:not(:hover) {
  animation: tier-ring 3s ease-out infinite;  /* same period for every label; JS aligns the phase */
}
@keyframes tier-ring {
  0%   { box-shadow: 0 0 0 0 var(--pill-glow, rgba(0, 113, 227, 0.35)); }
  55%  { box-shadow: 0 0 0 12px rgba(0, 113, 227, 0); }  /* one ring per cycle, evenly spaced */
  55.01%, 100% { box-shadow: 0 0 0 0 rgba(0, 113, 227, 0); }
}
@media (prefers-reduced-motion: reduce) {
  .post-container .pub-fold:not(.is-open) > summary.pub-category[class*="tier-"] { animation: none !important; }
}

/* bio highlights: light blue capsule tags */
.post-container .hl {
  font-weight: 600;
  color: #0058b0;
  background: rgba(0, 113, 227, 0.09);
  border: 1px solid rgba(0, 113, 227, 0.25);
  border-radius: 6px;
  padding: 1px 6px;
  -webkit-box-decoration-break: clone;
  box-decoration-break: clone;  /* keep rounded edges when a tag wraps to the next line */
}

/* homepage layout: wider page on large screens (Bootstrap 3 caps .container at 1170px) */
@media (min-width: 1200px) {
  body > .container, .intro-header > .container { width: auto; max-width: 1280px; padding-left: 32px; padding-right: 32px; }
  body > .container > .row > .postlist-container { width: 73%; margin-left: 0; }
  body > .container > .row > .sidebar-container { width: 24%; margin-left: 3%; }
  body > .container > .row > .postlist-container .post-container { padding-right: 2%; }
}

/* diamond card: same white card as the others, but with a prismatic (ice blue / violet / pink) glow instead of gold;
   on hover the glow colours rotate slowly around the card */
.post-container .paper-card.diamond-card {
  box-shadow: -10px 6px 30px rgba(125, 211, 252, 0.28), 10px 6px 30px rgba(244, 114, 182, 0.22),
              0 10px 34px rgba(167, 139, 250, 0.22), 0 4px 10px rgba(0, 0, 0, 0.05);
}
.post-container .paper-card.diamond-card:hover {
  /* same pastel prism as the Visual Autoregression label, lightened for body text, flowing left -> right */
  background-image: linear-gradient(90deg, #eef9ff 0%, #f6f0ff 17%, #fff0f7 33%, #fffaea 50%, #edfdf3 67%, #ecf5ff 83%, #eef9ff 100%);
  background-size: 200% 100%;
  background-repeat: repeat-x;
  animation: diamond-glow 4s linear infinite, diamond-flow 6s linear infinite;
}
@keyframes diamond-flow { from { background-position: 0% 50%; } to { background-position: -200% 50%; } }
@keyframes diamond-glow {
  0%, 100% { box-shadow: -12px 8px 40px rgba(125, 211, 252, 0.42), 12px 8px 40px rgba(244, 114, 182, 0.34), 0 14px 44px rgba(167, 139, 250, 0.32), 0 6px 15px rgba(0, 0, 0, 0.08); }
  33%      { box-shadow: -12px 8px 40px rgba(167, 139, 250, 0.42), 12px 8px 40px rgba(125, 211, 252, 0.34), 0 14px 44px rgba(252, 211, 77, 0.26), 0 6px 15px rgba(0, 0, 0, 0.08); }
  66%      { box-shadow: -12px 8px 40px rgba(244, 114, 182, 0.42), 12px 8px 40px rgba(110, 231, 183, 0.32), 0 14px 44px rgba(125, 211, 252, 0.32), 0 6px 15px rgba(0, 0, 0, 0.08); }
}
@media (prefers-reduced-motion: reduce) { .post-container .paper-card.diamond-card:hover { animation: none; } }
/* the same card as a quiet sheet of clear glass: almost white, a bright thin rim, a hint of colour at the edges */
.post-container .paper-card.glass-card, .post-container .paper-card.glass-card:hover {
  position: relative; border: 0; border-radius: 22px; animation: none;
  background: linear-gradient(135deg, rgba(232,244,255,.75) 0%, rgba(255,255,255,.9) 38%, rgba(255,255,255,.9) 64%, rgba(243,236,255,.75) 100%);
  box-shadow: inset 0 1.5px 1px #fff, inset 0 0 14px rgba(255,255,255,.9), inset 0 -8px 18px -12px rgba(120,150,230,.30),
              0 0 0 1px rgba(110,130,190,.13), 0 10px 30px rgba(90,110,180,.13), 0 2px 6px rgba(40,50,90,.05);
}
.post-container .paper-card.glass-card:hover {
  box-shadow: inset 0 1.5px 1px #fff, inset 0 0 14px rgba(255,255,255,.9), inset 0 -8px 18px -12px rgba(120,150,230,.38),
              0 0 0 1px rgba(110,130,190,.16), 0 16px 40px rgba(90,110,180,.19), 0 3px 8px rgba(40,50,90,.06);
}
/* light catching the rim, stronger at two opposite corners */
.paper-card.glass-card::after {
  content: ""; position: absolute; inset: 0; border-radius: inherit; padding: 1.5px; pointer-events: none;
  background: linear-gradient(125deg, rgba(125,195,255,.75) 0%, rgba(255,255,255,.9) 22%, rgba(255,255,255,.2) 50%, rgba(255,255,255,.9) 78%, rgba(190,160,255,.7) 100%);
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor;
  mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0);
}
/* with WebGL2 the sheet gets real thickness and refraction (js/glass-card.js); the style above is the fallback */
.post-container .paper-card.glass-on, .post-container .paper-card.glass-on:hover { background: none; box-shadow: none; transition: transform .2s ease; }
.paper-card.glass-on::after { display: none; }
.paper-card.glass-on .glass-skin { position: absolute; left: -64px; top: -64px; width: calc(100% + 128px); height: calc(100% + 128px); max-width: none; margin: 0; pointer-events: none; }
.paper-card.glass-on .card-content { position: relative; z-index: 1; padding: 4px 8px; }
/* text hierarchy by size, weight and opacity of one ink, not by extra colours or italics */
.post-container .paper-card.glass-on h4 { font-size: 22px; line-height: 1.2; font-weight: 700; letter-spacing: -.02em; color: #1d1d1f; margin-bottom: 10px; }
.post-container .paper-card.glass-on .authors { font-size: 15px; color: rgba(29,29,31,.78); }
.post-container .paper-card.glass-on .authors strong { font-weight: 600; color: #1d1d1f; }
.post-container .paper-card.glass-on .venue { font-size: 14px; font-style: normal; font-weight: 500; color: rgba(29,29,31,.72); }
</style>



Dongli Xu is a PhD student at KU Leuven, supervised by [Prof. Matthew B. Blaschko](https://homes.esat.kuleuven.be/~mblaschk/). His long-term goal is building a single large neural network with everything a mind needs to sense, think, predict, and act in the physical world. His current work trains a <span class="hl">native LLM</span>, with a <span class="hl">single next-token prediction objective</span>, to both <span class="hl">sense and imagine</span> the world.

He has gained industry research experience at [SAIS](https://www.sais.com.cn/) and [Everlyn.ai](https://about.everlyn.ai/). Before joining KU Leuven, he received his master's degree from the University of Sydney, conducted computer vision research at the University of Electronic Science and Technology of China, and received his bachelor's degree from Harbin Engineering University.

<div class="internship-alert" role="status">
  <span class="pulse-dot" aria-hidden="true"></span>
  <span>I am currently seeking research internship opportunities in world models, unified models, and multimodal models. <a href="mailto:dongliixu@gmail.com">Let's connect!</a></span>
</div>

---
## Research Vision

Generally, I want to build **one model** that can **see, think, act, and predict**: a single network, trained only to **predict the next token**, in which vision, language, and action are all tokens of one sequence.

{% include vision-stream.html %}

Specifically, I am interested in:
{: style="margin-bottom: 4px;"}

- Generative Models
  - Pixel-space Generation
  - Visual Autoregressive Models
  - Diffusion Models
- World Models
- Unified Multimodal Models
- Object Detection
{: style="margin-top: 0;"}

---
## 📰 News

<div class="timeline">
  <!-- 2026 -->
  <div class="timeline-item gold">
    <div class="timeline-date">May 2026</div>
    <div class="timeline-content">
      Our next EuroHPC project, <a href="https://www.eurohpc-ju.europa.eu/pixelgen-high-resolution-pixel-space-generation-diffusion-and-autoregression_en" target="_blank"><b>PixelGen: High-Resolution Pixel-Space Generation with Diffusion and Autoregression</b></a>, has been awarded <b>160,000 A100 GPU hours</b> on the <b>Leonardo BOOSTER</b> supercomputer 🎉
    </div>
  </div>

  <div class="timeline-item normal">
    <div class="timeline-date">Jan. 2026</div>
    <div class="timeline-content">
      <b>SoftCFG</b> is accepted at <b>ICLR 2026</b>.
    </div>
  </div> 

<details class="timeline-more">
    <summary>Show more history</summary>

  <!-- 2025 -->
  <div class="timeline-item gold">
    <div class="timeline-date">Oct. 2025</div>
    <div class="timeline-content">
      My research proposal on <b>next-generation visual AR models</b> has been approved by 
      <a href="https://eurohpc-ju.europa.eu" target="_blank">EuroHPC AI Factory for Science and Collaborative EU Projects</a>, granting <b>80,000 H100 GPU hours</b> on the <a href="https://www.bsc.es/marenostrum/marenostrum-5" target="_blank">MareNostrum5</a> supercomputer 🎉  
      Thanks to <b>Sebastian</b>, <b>Teodora</b>, and <b>Matthew</b> for the support!
    </div>
  </div>

  <div class="timeline-item gold">
    <div class="timeline-date">Jun. 2025</div>
    <div class="timeline-content">
      I accept the PhD offer at <b>KU Leuven</b>, supported by the 
      <a href="https://www.flandersairesearch.be/en" target="_blank">Flanders AI Research Program</a>.
    </div>
  </div>

<div class="timeline-item">
  <div class="timeline-date">Jan. 2023</div>
  <div class="timeline-content">Graduated from the <b>University of Sydney</b>!</div>
</div>

<div class="timeline-item gold">
  <div class="timeline-date">Jul. 2021</div>
  <div class="timeline-content">Started my master's study at the <b>University of Sydney</b>.</div>
</div>
  </details>

</div>








<!-- ## Education
### **University of Sydney** `Australia, 2021.8 - 2023.1`
```
- M. in Information Technology
```


### **Harbin Engineering University** `Harbin, China 2016.9 - 2020.6`
```
- B. E. in Computer Science
``` -->


<!-- ## Experience
### **University of Electronic Science and Techology of China** `2020.7 - 2021.8 `

```
Chengdu, Sichuan, P. R. China 
```

- Research Assistant in [Data Intelligence Group](diggers.ai)
- 

### **Harbin Engineering University** `2016.9 - 2020.6`

```
Harbin, Heilongjiang, P. R. China 
```

- Research Assistant in Group of Intelligent Signal Processing
- Co-advised by [Prof. Jian Guan](http://homepage.hrbeu.edu.cn/web/guanjian1), [Dr. Pengming Feng](http://) and [Prof. Wenwu Wang](http://personal.ee.surrey.ac.uk/Personal/W.Wang/) -->

---
## Selected Publications
<p class="pub-note">Full list on <a href="https://scholar.google.com/citations?user=BfZECLsAAAAJ" target="_blank">Google Scholar</a>.</p>

<details class="pub-fold is-open" open>
<summary class="pub-category tier-diamond">Visual Autoregression <small>(2025 – present)</small><span class="fold-hint" data-show="Show 3 papers" data-hide="Hide"></span></summary>
<div class="pub-fold-body">
  <div class="paper-card diamond-card glass-card">
    <div class="card-content">
    <h4>Nothing but Pixels for Image Generation</h4>
    <div class="authors"> <strong>Dongli Xu</strong>, Matthew B. Blaschko</div>
    <div class="venue">Will be released soon!</div>
    </div>
  </div>

<div class="publications-grid">
  <div class="paper-card gold-card">
  <img src="/img/papers/2025-10-2-SoftCFG.png" alt="Paper Image" class="card-image">
  <div class="card-content">
    <h4>SoftCFG: Uncertainty-guided Stable Guidance for Visual Autoregressive Model</h4>
    <div class="authors"><strong>Dongli Xu</strong>, Aleksei Tiulpin, Matthew B. Blaschko</div>
    <div class="venue">International Conference on Learning Representations (ICLR), 2026</div>
    <div class="links">
        <a href="https://arxiv.org/pdf/2510.00996.pdf">PDF</a>
        <a href="https://github.com/Xudangliatiger/SoftCFG">Repo</a>
    </div>
  </div>
</div>
</div>

  <div class="paper-card">
    <img src="{{page.homepage.url}}/img/papers/2025-10-2-ORT.png" alt="Paper Image" class="card-image">
    <div class="card-content">
    <h4>Revisiting Random Generation Order: Ordinal-biased Random Training for Efficient Visual Autoregressive Models</h4>
    <div class="authors"> <strong>Dongli Xu</strong>*, Xuanming Cui*, Tan Pan, Chen Jiang, Yuan Cheng, Harry Yang, Ser-Nam Lim</div>
    <div class="venue">Will be released soon!</div>
    </div>
  </div>
</div>
</details>

<details class="pub-fold is-open" open>
<summary class="pub-category tier-platinum">GenAI Detection <small>(2026)</small><span class="fold-hint" data-show="Show 1 paper" data-hide="Hide"></span></summary>
<div class="pub-fold-body">
  <div class="paper-card">
    <div class="card-content">
    <h4>Pixel Echo: Multiscale Phase Decomposition of Generator Fingerprints</h4>
    <div class="authors"> <strong>Dongli Xu</strong>, Matthew B. Blaschko</div>
    <div class="venue">Will be released soon!</div>
    </div>
  </div>
</div>
</details>

<details class="pub-fold is-open" open>
<summary class="pub-category tier-platinum">Image Editing <small>(2024)</small><span class="fold-hint" data-show="Show 1 paper" data-hide="Hide"></span></summary>
<div class="pub-fold-body">
<div class="paper-card gold-card">
  <img src="{{page.homepage.url}}/img/papers/2024-05-FastDrag.jpg" alt="FastDrag example: dragging an owl's beak" class="card-image">
  <div class="card-content">
    <h4><a href="https://fastdrag-site.github.io/">FastDrag: Manipulate Anything in One Step</a></h4>
    <div class="authors">Jiaxuan Zhao, Jian Guan, Congyi Fan, <strong>Dongli Xu</strong>, Youtian Lin, Haiwei Pan, Pengming Feng</div>
    <div class="venue">Annual Conference on Neural Information Processing Systems (NeurIPS), 2024</div>
    <div class="links">
      <a href="https://arxiv.org/pdf/2405.15769">PDF</a>
      <a href="{{page.homepage.url}}/paper/">BibTeX</a>
      <a href="https://github.com/XuanjiaZ/FastDrag">Repo</a>
    </div>
  </div>
</div>
</div>
</details>

<details class="pub-fold">
<summary class="pub-category tier-gold">Object Detection <small>(2020 – 2023)</small><span class="fold-hint" data-show="Show 3 papers" data-hide="Hide"></span></summary>

<div class="pub-fold-body">
<div class="paper-card gold-card">
  <div class="card-content ">
    <h4><a href="https://openaccess.thecvf.com/content/CVPR2023/html/Deng_Harmonious_Teacher_for_Cross-Domain_Object_Detection_CVPR_2023_paper.html">Harmonious Teacher for Cross-domain Object Detection</a></h4>
    <div class="authors">Jinhong Deng, <strong>Dongli Xu</strong>, Wen Li, Lixing Duan</div>
    <div class="venue">IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR), 2023 </div>
    <div class="links">
      <a href="https://openaccess.thecvf.com/content/CVPR2023/papers/Deng_Harmonious_Teacher_for_Cross-Domain_Object_Detection_CVPR_2023_paper.pdf">PDF</a>
      <a href="{{page.homepage.url}}/paper/2023_CVPR_HarmoniousTeacher.txt">BibTeX</a>
      <a href="https://github.com/kinredon/Harmonious-Teacher">Repo</a>
    </div>
  </div>
</div>

<div class="paper-card">
  <div class="card-content">
    <h4><a href="https://openaccess.thecvf.com/content/CVPR2022/html/Xu_Revisiting_AP_Loss_for_Dense_Object_Detection_Adaptive_Ranking_Pair_CVPR_2022_paper.html">Revisiting AP Loss for Dense Object Detection: Adaptive Ranking Pair Selection</a></h4>
    <div class="authors"><strong>Dongli Xu</strong>, Jinhong Deng, Wen Li</div>
    <div class="venue">IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR), 2022</div>
    <div class="links">
      <a href="https://openaccess.thecvf.com/content/CVPR2022/papers/Xu_Revisiting_AP_Loss_for_Dense_Object_Detection_Adaptive_Ranking_Pair_CVPR_2022_paper.pdf">PDF</a>
      <a href="{{page.homepage.url}}/paper/2022_CVPR_APELoss.txt">BibTeX</a>
      <a href="https://github.com/Xudangliatiger/APE-Loss">Repo</a>
    </div>
  </div>
</div>

<div class="paper-card">
  <div class="card-content">
    <h4><a href="https://ieeexplore.ieee.org/document/9153932">Association Loss for Visual Object Detection</a></h4>
    <div class="authors"><strong>Dongli Xu</strong>, Jian Guan, Pengming Feng, Wenwu Wang</div>
    <div class="venue">IEEE Signal Processing Letters (SPL), 2020 </div>
    <div class="links">
      <a href="http://epubs.surrey.ac.uk/858303/1/XuGFW_SPL_2020.pdf">PDF</a>
      <a href="{{page.homepage.url}}/paper/2020_SPL_associationLoss.txt">BibTeX</a>
      <a href="https://github.com/Xudangliatiger/AssociationLoss">Repo</a>
    </div>
  </div>
</div>
</div>
</details>
<script>
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var DEFAULT = ['#0071e3', '#4aa3ff', '#f5b301', '#ffd54a', '#bf5af2'];
  var TIERS = {
    'tier-diamond':  { colors: ['#ffffff', '#a5f3fc', '#93c5fd', '#c4b5fd', '#fbcfe8', '#fde68a'], idle: 700, gem: '' },
    'tier-platinum': { colors: ['#3fd0c9', '#7ff0e4', '#1fa59a', '#b8fff4', '#e6fffb'], idle: 1000, gem: '' },  /* LoL-style platinum: teal/jade */
    'tier-gold':     { colors: ['#f5b301', '#ffd54a', '#ff9f0a', '#ffe9a8', '#fffbe8'], idle: 1300, gem: '' }
  };
  function tierOf(el) { for (var k in TIERS) if (el.classList.contains(k)) return TIERS[k]; return null; }

  /* sparkles: every .pub-category label; colors from data-sparks="#hex,#hex,..." */
  function sparkler(el) {
    var tier = tierOf(el);
    var colors = (el.getAttribute('data-sparks') || '').split(',').map(function (c) { return c.trim(); }).filter(Boolean);
    if (!colors.length) colors = tier ? tier.colors : DEFAULT;
    function spark(x, y, dx, dy, size, dur, linger) {
      var sp = document.createElement('span');
      sp.className = 'fold-spark';
      sp.textContent = Math.random() < 0.7 ? '✦' : '✧';
      sp.style.left = x + 'px'; sp.style.top = y + 'px';
      sp.style.fontSize = size + 'px';
      sp.style.color = colors[Math.floor(Math.random() * colors.length)];
      if (sp.style.color === 'rgb(255, 255, 255)') sp.style.textShadow = '0 0 6px rgba(120,160,255,.9), 0 0 2px rgba(120,160,255,.9)';
      el.appendChild(sp);
      var rot = (Math.random() * 2 - 1) * 180;
      function at(f, sc, op, off) {
        return { transform: 'translate(calc(-50% + ' + dx * f + 'px), calc(-50% + ' + dy * f + 'px)) scale(' + sc + ') rotate(' + rot * f + 'deg)', opacity: op, offset: off };
      }
      var frames = linger
        /* twinkle: pop in, hold and shimmer, then fade slowly */
        ? [at(0, 0, 0, 0), at(0.15, 1.1, 1, 0.14), at(0.35, 0.82, 0.75, 0.38), at(0.55, 1.05, 1, 0.6), at(0.75, 0.85, 0.8, 0.8), at(1, 0, 0, 1)]
        : [at(0, 0, 0, 0), at(0.6, 1.15, 1, 0.3), at(0.85, 0.9, 0.9, 0.65), at(1, 0, 0, 1)];
      sp.animate(frames, { duration: dur, easing: 'ease-in-out' }).onfinish = function () { sp.remove(); };
    }
    function twinkle(n) {
      var w = el.offsetWidth, h = el.offsetHeight;
      for (var i = 0; i < (n || 3); i++) {
        var edge = Math.random();
        var x = edge < 0.5 ? Math.random() * w : (Math.random() < 0.5 ? -4 : w + 4);
        var y = edge < 0.5 ? (Math.random() < 0.5 ? -4 : h + 4) : Math.random() * h;
        spark(x, y, (Math.random() * 2 - 1) * 8, -4 - Math.random() * 8, 9 + Math.random() * 7, 1800 + Math.random() * 700, true);
      }
    }
    function burst(x, y) {
      for (var i = 0; i < 14; i++) {
        var ang = (i / 14) * Math.PI * 2 + Math.random() * 0.4, dist = 28 + Math.random() * 30;
        spark(x, y, Math.cos(ang) * dist, Math.sin(ang) * dist, 8 + Math.random() * 8, 1100 + Math.random() * 400);
      }
    }
    var foldEl = el.closest('.pub-fold');
    function isOpen() { return !!(foldEl && foldEl.classList.contains('is-open')); }
    el._twinkle = function (n) { if (!reduce && el.animate) twinkle(n); };
    if (reduce || !el.animate) return;
    var tw = null;
    var hoverEvery = tier ? Math.round(tier.idle * 0.7) : 420;  /* hover: ~30% faster than idle */
    el.addEventListener('mouseenter', function () { clearInterval(tw); twinkle(2); tw = setInterval(function () { twinkle(Math.random() < 0.6 ? 1 : 2); }, hoverEvery); });
    el.addEventListener('mouseleave', function () { clearInterval(tw); tw = null; });
    el.addEventListener('click', function (e) {
      var r = el.getBoundingClientRect();
      burst(e.clientX ? e.clientX - r.left : r.width / 2, e.clientY ? e.clientY - r.top : r.height / 2);
    });
    if (tier && 'IntersectionObserver' in window) {
      var visible = false, idle = null;
      function idleTick() {
        if (!visible || el.matches(':hover') || isOpen()) return;
        twinkle(Math.random() < 0.6 ? 1 : 2);
      }
      new IntersectionObserver(function (es) {
        es.forEach(function (en) {
          visible = en.isIntersecting;
          if (visible && !idle) idle = setInterval(idleTick, tier.idle + Math.random() * 150);
          if (!visible && idle) { clearInterval(idle); idle = null; }
        });
      }, { threshold: 0.6 }).observe(el);
    }
  }
  document.querySelectorAll('.post-container .pub-category').forEach(sparkler);

  /* animated fold */
  var RING = 3000;  /* must match the tier-ring animation duration */
  document.querySelectorAll('.pub-fold').forEach(function (d) {
    var s = d.querySelector('summary'), body = d.querySelector('.pub-fold-body'), anim = null;
    if (!s || !body || !body.animate) return;
    function done() { body.style.overflow = ''; anim = null; }
    s.addEventListener('click', function (e) {
      e.preventDefault();
      if (reduce) { d.open = !d.open; d.classList.toggle('is-open', d.open); return; }
      var from = d.open ? body.offsetHeight : 0;
      if (anim) { from = body.getBoundingClientRect().height; anim.cancel(); }
      body.style.overflow = 'hidden';
      if (!d.classList.contains('is-open')) {
        d.classList.add('is-open'); d.open = true;
        var h = body.scrollHeight;
        anim = body.animate([{ height: from + 'px', opacity: 0.3 }, { height: h + 'px', opacity: 1 }],
                            { duration: 520, easing: 'cubic-bezier(.2,.8,.2,1)' });
        body.querySelectorAll('.paper-card').forEach(function (c, i) {
          c.animate([{ opacity: 0, transform: 'translateY(28px) scale(.92)' },
                     { opacity: 1, transform: 'none' }],
                    { duration: 620, delay: 80 + i * 120, easing: 'cubic-bezier(.34,1.56,.64,1)', fill: 'backwards' });
        });
        var opening = anim;
        anim.onfinish = done;
        setTimeout(function () { if (anim === opening) done(); }, 650);
      } else {
        d.classList.remove('is-open');
        anim = body.animate([{ height: (from || body.offsetHeight) + 'px', opacity: 1 }, { height: '0px', opacity: 0 }],
                            { duration: 360, easing: 'cubic-bezier(.4,0,.2,1)' });
        var closing = anim;
        function finishClose() { if (anim !== closing) return; closing.cancel(); d.open = false; done(); }
        anim.onfinish = finishClose;
        setTimeout(finishClose, 450);  /* fallback if animations are throttled (background tab) */
      }
    });
    /* keep every label's ring pulse on one shared clock, so they pulse in step */
    function syncRing() { s.style.animationDelay = -(performance.now() % RING) + 'ms'; }
    syncRing();
    s.addEventListener('mouseleave', syncRing);
    s.addEventListener('click', syncRing);
  });
})();
</script>
<script src="{{ site.baseurl }}/js/glass-card.js?v=39"></script>

## Grants & Funding
- **EuroHPC AI Factory for Science and Collaborative EU Projects** — [PixelGen: High-Resolution Pixel-Space Generation with Diffusion and Autoregression](https://www.eurohpc-ju.europa.eu/pixelgen-high-resolution-pixel-space-generation-diffusion-and-autoregression_en), 160,000 A100 GPU hours on Leonardo BOOSTER `2026 – 2027`
- **EuroHPC AI Factory for Science and Collaborative EU Projects** — [Next-generation Autoregressive Visual Generative Model](https://www.eurohpc-ju.europa.eu/next-generation-autoregressive-visual-generative-model_en), 80,000 H100 GPU hours on MareNostrum 5 `2025 – 2026`
- **Flanders AI Research Program** — PhD research at KU Leuven `2025 – present`



<!-- ## Contact Details

TEL: +86-188-4579-3185<br>
Email: [dongliixu@gmail](mailto:dongliixu@gmail)<br> -->

<!-- CHI'20 Best Paper Honourable Mention Award `CMU, 2020` <br> -->
<!-- Phi Beta Kappa `Dickinson, 2018` <br>
Excellence in Computer Science Award `Columbia, 2018` <br>
Travel Award PL Mentoring Workshop (PLMW) `SPLASH, 2018` <br>
Tau Beta Pi, Engineering Honor Society `Columbia, 2017` <br>
Computer Science Departmental Honors `Dickinson, 2016` <br>
Pi Mu Epsilon, Mathematics Honor Society `Dickinson, 2016` <br>
Upsilon Pi Epsilon, Computer Science Honor Society `Dickinson, 2016` <br>
Alpha Lambda Delta, First year Honor Society `Dickinson, 2013`<br>
John Montgomery Scholarship `Dickinson, 2013` <br> -->



<!-- ## Teaching -->

<!-- Teaching Assistant, **Programming Languages and Translators (COMS 4115)** `Columbia, 2017 - 2018` <br>
Teaching Assistant, **Introduction to Java II (COMP 132)** `Dickinson, 2016` <br>
Peer Tutor, **Data Structures and Problem Solving (COMP 232)** `Dickinson, 2016` <br>
Computer Lab Consultant `Dickinson, 2014 - 2016` <br> -->


## Service

Conference Reviewer: `CVPR, 2023-2025` `ICCV, 2025` `ECCV, 2024` `ICLR, 2025` `NeurIPS, 2024-2025` `AAAI, 2025` `ICASSP, 2024-2025`<br>
Journal Reviewer: `ACM Computing Surveys, 2023`

---
### Footer
Last updated: Dec. 2026
