<script setup>
const emit = defineEmits(['navigate']);
</script>

<template>
  <div class="navy-card ov-anim-card">
    <svg
      class="ov-svg"
      viewBox="0 0 920 260"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Sơ đồ động lộ trình 4 chặng Kiểm thử nâng cao cùng AI từ Y1 đến Y10"
    >
      <defs>
        <pattern id="ovDots" width="22" height="22" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.2" fill="#132c5e" opacity="0.1" />
        </pattern>
        <linearGradient id="ovNavy" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#1d4082" />
          <stop offset="1" stop-color="#0c1d44" />
        </linearGradient>
        <linearGradient id="ovLine" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#132c5e" />
          <stop offset="50%" stop-color="#3366cc" />
          <stop offset="100%" stop-color="#10b981" />
        </linearGradient>
      </defs>

      <rect width="920" height="260" rx="16" fill="#f8fafc" />
      <rect width="920" height="260" rx="16" fill="url(#ovDots)" />

      <!-- Animated Connecting Track -->
      <path d="M120 124 H800" stroke="#e2e8f0" stroke-width="6" stroke-linecap="round" />
      <path class="ov-track" d="M120 124 H800" stroke="url(#ovLine)" stroke-width="6" stroke-linecap="round" stroke-dasharray="14 8" fill="none" />

      <!-- Traveling Light Packet -->
      <circle class="ov-packet" cx="120" cy="124" r="8" fill="#3366cc" />

      <!-- STAGE 1: Y1 - Y3 -->
      <g class="ov-stage st1" role="button" tabindex="0" @click="emit('navigate', 'Y1')">
        <rect x="28" y="34" width="194" height="192" rx="16" fill="#ffffff" stroke="#132c5e" stroke-opacity="0.24" stroke-width="1.5" />
        <rect x="46" y="50" width="78" height="24" rx="12" fill="#132c5e" />
        <text x="85" y="66" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="800" fill="#ffffff">Y1 – Y3</text>
        <text x="46" y="102" font-family="Inter, sans-serif" font-size="15" font-weight="800" fill="#0c1d44">Nền Tảng Selenium</text>
        <text x="46" y="126" font-family="Inter, sans-serif" font-size="12" fill="#475569">• NUnit 4 + .NET 8</text>
        <text x="46" y="146" font-family="Inter, sans-serif" font-size="12" fill="#475569">• Locator data-test</text>
        <text x="46" y="166" font-family="Inter, sans-serif" font-size="12" fill="#475569">• Explicit Wait 100%</text>
        <rect x="46" y="184" width="158" height="26" rx="8" fill="#e8effc" />
        <text x="125" y="201" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="700" fill="#132c5e">Mở từ Y1 →</text>
      </g>

      <!-- STAGE 2: Y4 - Y6 -->
      <g class="ov-stage st2" role="button" tabindex="0" @click="emit('navigate', 'Y4')">
        <rect x="250" y="34" width="194" height="192" rx="16" fill="#ffffff" stroke="#132c5e" stroke-opacity="0.24" stroke-width="1.5" />
        <rect x="268" y="50" width="78" height="24" rx="12" fill="#1d4082" />
        <text x="307" y="66" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="800" fill="#ffffff">Y4 – Y6</text>
        <text x="268" y="102" font-family="Inter, sans-serif" font-size="15" font-weight="800" fill="#0c1d44">Framework &amp; Speed</text>
        <text x="268" y="126" font-family="Inter, sans-serif" font-size="12" fill="#475569">• POM 4 tầng OOP</text>
        <text x="268" y="146" font-family="Inter, sans-serif" font-size="12" fill="#475569">• JSON Data-Driven</text>
        <text x="268" y="166" font-family="Inter, sans-serif" font-size="12" fill="#475569">• Parallel + .trx + PNG</text>
        <rect x="268" y="184" width="158" height="26" rx="8" fill="#e8effc" />
        <text x="347" y="201" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="700" fill="#132c5e">Mở từ Y4 →</text>
      </g>

      <!-- STAGE 3: Y7 -->
      <g class="ov-stage st3" role="button" tabindex="0" @click="emit('navigate', 'Y7')">
        <rect x="472" y="34" width="194" height="192" rx="16" fill="url(#ovNavy)" />
        <rect x="490" y="50" width="112" height="24" rx="12" fill="#3366cc" />
        <text x="546" y="66" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="800" fill="#ffffff">Y7 · TRỌNG TÂM</text>
        <text x="490" y="102" font-family="Inter, sans-serif" font-size="15" font-weight="800" fill="#ffffff">AI Soạn – Người Duyệt</text>
        <text x="490" y="126" font-family="Inter, sans-serif" font-size="12" fill="#bfdbfe">• Prompt R-C-C-O</text>
        <text x="490" y="146" font-family="Inter, sans-serif" font-size="12" fill="#bfdbfe">• Lọc GIỮ / SỬA / BỎ</text>
        <text x="490" y="166" font-family="Inter, sans-serif" font-size="12" fill="#bfdbfe">• Bắt lỗi Hallucination</text>
        <rect x="490" y="184" width="158" height="26" rx="8" fill="rgba(255,255,255,0.16)" />
        <text x="569" y="201" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="700" fill="#ffffff">Mở trang Y7 →</text>
      </g>

      <!-- STAGE 4: Y8 - Y10 -->
      <g class="ov-stage st4" role="button" tabindex="0" @click="emit('navigate', 'Y8')">
        <rect x="694" y="34" width="198" height="192" rx="16" fill="#ffffff" stroke="#10b981" stroke-opacity="0.45" stroke-width="1.5" />
        <rect x="712" y="50" width="84" height="24" rx="12" fill="#10b981" />
        <text x="754" y="66" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="800" fill="#ffffff">Y8 – Y10</text>
        <text x="712" y="102" font-family="Inter, sans-serif" font-size="15" font-weight="800" fill="#0c1d44">CI/CD &amp; Portfolio</text>
        <text x="712" y="126" font-family="Inter, sans-serif" font-size="12" fill="#475569">• Git PR &amp; Conflict</text>
        <text x="712" y="146" font-family="Inter, sans-serif" font-size="12" fill="#475569">• GitHub Actions CI</text>
        <text x="712" y="166" font-family="Inter, sans-serif" font-size="12" fill="#475569">• README &amp; Demo .NET</text>
        <rect x="712" y="184" width="162" height="26" rx="8" fill="#ecfdf5" />
        <text x="793" y="201" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="700" fill="#047857">Mở từ Y8 →</text>
      </g>
    </svg>
  </div>
</template>

<style scoped>
.ov-anim-card {
  padding: 12px;
  margin-bottom: 24px;
  overflow: hidden;
}

.ov-svg {
  display: block;
  width: 100%;
  height: auto;
}

.ov-track {
  animation: ovDash 1.4s linear infinite;
}

@keyframes ovDash {
  to { stroke-dashoffset: -44; }
}

.ov-packet {
  animation: ovTravel 5.5s ease-in-out infinite;
}

@keyframes ovTravel {
  0% { transform: translateX(0); opacity: 0; }
  8% { opacity: 1; }
  92% { opacity: 1; }
  100% { transform: translateX(680px); opacity: 0; }
}

.ov-stage {
  cursor: pointer;
  transform-box: fill-box;
  transform-origin: center;
  transition: transform 0.22s ease;
  animation: stageFloat 5s ease-in-out infinite;
}

.st1 { animation-delay: 0s; }
.st2 { animation-delay: 0.6s; }
.st3 { animation-delay: 1.2s; }
.st4 { animation-delay: 1.8s; }

.ov-stage:hover {
  animation-play-state: paused;
  transform: translateY(-6px) scale(1.02);
}

@keyframes stageFloat {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-5px); }
}

@media (prefers-reduced-motion: reduce) {
  .ov-track, .ov-packet, .ov-stage { animation: none !important; }
}
</style>
