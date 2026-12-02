<script setup>
import { ref } from 'vue';

const cardRef = ref(null);
const rx = ref('0deg');
const ry = ref('0deg');
const mx = ref('50%');
const my = ref('50%');

const prefersReduced =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function onMove(e) {
  if (prefersReduced || !cardRef.value) return;
  const rect = cardRef.value.getBoundingClientRect();
  const px = (e.clientX - rect.left) / rect.width;
  const py = (e.clientY - rect.top) / rect.height;
  rx.value = `${((0.5 - py) * 9).toFixed(2)}deg`;
  ry.value = `${((px - 0.5) * 11).toFixed(2)}deg`;
  mx.value = `${(px * 100).toFixed(1)}%`;
  my.value = `${(py * 100).toFixed(1)}%`;
}

function onLeave() {
  rx.value = '0deg';
  ry.value = '0deg';
}
</script>

<template>
  <div class="tilt-stage">
    <div
      ref="cardRef"
      class="navy-card tilt-card"
      :style="{ '--rx': rx, '--ry': ry, '--mx': mx, '--my': my }"
      @mousemove="onMove"
      @mouseleave="onLeave"
    >
      <slot />
    </div>
  </div>
</template>
