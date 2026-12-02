<script setup>
import { ref, computed } from 'vue';
import { Layers, Code2, ShieldCheck, Cpu } from 'lucide-vue-next';
import { pomLayers3D } from '../data/curriculumData';

const activeId = ref(pomLayers3D[1].id);
const activeLayer = computed(() =>
  pomLayers3D.find((item) => item.id === activeId.value) || pomLayers3D[0]
);

const iconMap = {
  tests: Code2,
  pages: Layers,
  basepage: ShieldCheck,
  infra: Cpu
};
</script>

<template>
  <div class="pom-3d-grid">
    <div class="stack-3d-viewport" role="listbox" aria-label="Các tầng kiến trúc POM 3D">
      <button
        v-for="(layer, idx) in pomLayers3D"
        :key="layer.id"
        type="button"
        class="navy-card stack-3d-layer"
        :class="{ 'is-active': layer.id === activeId }"
        :style="{ marginBottom: idx < pomLayers3D.length - 1 ? '14px' : '0' }"
        @click="activeId = layer.id"
        :aria-selected="layer.id === activeId"
      >
        <div class="layer-row">
          <component :is="iconMap[layer.id]" class="mono-icon" :size="20" :stroke-width="1.75" />
          <div class="layer-meta">
            <span class="layer-title">{{ layer.layer }}</span>
            <span class="layer-file">{{ layer.file }}</span>
          </div>
          <span class="layer-index">0{{ 4 - idx }}</span>
        </div>
      </button>
    </div>

    <div class="navy-card detail-panel">
      <div class="badge-navy" style="margin-bottom: 12px;">
        <Layers class="mono-icon" :size="14" />
        <span>Chi tiết tầng kiến trúc đang chọn</span>
      </div>
      <h4 class="detail-title">{{ activeLayer.layer }}</h4>
      <p class="detail-file">{{ activeLayer.file }}</p>
      <p class="detail-role">{{ activeLayer.role }}</p>
      <div class="layer-notes">
        <div class="note-box note-tip">
          <strong>Thực hành tốt:</strong> {{ activeLayer.practicalTip }}
        </div>
        <div class="note-box note-warn">
          <strong>Lỗi cần tránh:</strong> {{ activeLayer.antiPattern }}
        </div>
      </div>
      <pre class="code-block"><code>{{ activeLayer.example }}</code></pre>
    </div>
  </div>
</template>

<style scoped>
.pom-3d-grid {
  display: grid;
  grid-template-columns: 1.05fr 1fr;
  gap: 24px;
  align-items: center;
}

@media (max-width: 900px) {
  .pom-3d-grid {
    grid-template-columns: 1fr;
  }
}

.stack-3d-layer {
  width: 100%;
  text-align: left;
  padding: 16px 20px;
  color: inherit;
  font-family: inherit;
}

.layer-row {
  display: flex;
  align-items: center;
  gap: 14px;
}

.layer-meta {
  display: flex;
  flex-direction: column;
  gap: 2px;
  flex: 1;
}

.layer-title {
  font-weight: 700;
  font-size: 0.95rem;
  color: var(--navy-900);
}

.layer-file {
  font-family: var(--font-mono);
  font-size: 0.76rem;
  color: var(--navy-600);
}

.layer-index {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: var(--navy-800);
  background: var(--navy-100);
  padding: 3px 8px;
  border-radius: 6px;
  border: 1px solid var(--border-subtle);
  font-weight: 700;
}

.detail-panel {
  padding: 24px;
}

.detail-title {
  margin: 0 0 4px;
  font-size: 1.12rem;
  color: var(--navy-900);
}

.detail-file {
  margin: 0 0 12px;
  font-family: var(--font-mono);
  font-size: 0.8rem;
  color: var(--navy-600);
}

.detail-role {
  margin: 0 0 14px;
  font-size: 0.92rem;
  color: var(--text-body);
}

.layer-notes {
  display: grid;
  gap: 10px;
  margin-bottom: 16px;
}

.note-box {
  padding: 10px 13px;
  border-radius: 10px;
  font-size: 0.83rem;
  line-height: 1.5;
  color: var(--text-body);
}

.note-box strong {
  color: var(--navy-900);
}

.note-tip {
  background: var(--navy-50);
  border: 1px solid rgba(19, 44, 94, 0.2);
}

.note-warn {
  background: #fef2f2;
  border: 1px solid #fecaca;
  color: #7f1d1d;
}

.note-warn strong {
  color: #991b1b;
}
</style>
