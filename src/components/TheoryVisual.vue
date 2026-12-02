<script setup>
defineProps({
  scene: { type: Array, required: true }
});
</script>

<template>
  <div class="tv">
    <div v-for="(part, pi) in scene" :key="pi" class="tv-part">
      <div v-if="part.title" class="tv-title">{{ part.title }}</div>

      <!-- FLOW -->
      <div v-if="part.t === 'flow'" class="tv-flow">
        <template v-for="(it, i) in part.items" :key="i">
          <div class="tv-item tv-node" :class="`tone-${it.tone}`" :style="{ '--i': i }">
            <span class="tv-k">{{ it.k }}</span>
            <strong>{{ it.h }}</strong>
            <small>{{ it.s }}</small>
          </div>
          <span v-if="i < part.items.length - 1" class="tv-arrow" :style="{ '--i': i }">→</span>
        </template>
      </div>

      <!-- COMPARE -->
      <div v-else-if="part.t === 'compare'" class="tv-compare">
        <div class="tv-item tv-side tone-red" :style="{ '--i': 0 }">
          <strong>✕ {{ part.bad.h }}</strong>
          <ul><li v-for="(l, i) in part.bad.lines" :key="i">{{ l }}</li></ul>
        </div>
        <div class="tv-item tv-side tone-green" :style="{ '--i': 1 }">
          <strong>✓ {{ part.good.h }}</strong>
          <ul><li v-for="(l, i) in part.good.lines" :key="i">{{ l }}</li></ul>
        </div>
      </div>

      <!-- TREE -->
      <div v-else-if="part.t === 'tree'" class="tv-tree">
        <div
          v-for="(r, i) in part.rows"
          :key="i"
          class="tv-item tv-row"
          :style="{ '--i': i, paddingLeft: `${14 + r.ind * 22}px` }"
        >
          <span class="tv-file">{{ r.x }}</span>
          <span v-if="r.tag" class="tv-tag" :class="`tone-${r.tone}`">{{ r.tag }}</span>
        </div>
      </div>

      <!-- CHIPS -->
      <div v-else-if="part.t === 'chips'" class="tv-chips">
        <span
          v-for="(c, i) in part.items"
          :key="i"
          class="tv-item tv-chip"
          :class="`tone-${c.tone}`"
          :style="{ '--i': i }"
        >{{ c.x }}</span>
      </div>

      <!-- BARS -->
      <div v-else-if="part.t === 'bars'" class="tv-bars">
        <div v-for="(r, i) in part.rows" :key="i" class="tv-barrow">
          <span class="tv-barlabel">{{ r.l }}</span>
          <div class="tv-track">
            <div class="tv-fill" :class="`tone-${r.tone}`" :style="{ '--w': `${r.w}%`, '--i': i }"></div>
          </div>
          <span v-if="r.v" class="tv-barval">{{ r.v }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.tv {
  margin-top: 16px;
  padding-top: 14px;
  border-top: 1px dashed var(--border-strong);
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.tv-title {
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.02em;
  color: var(--navy-700);
  margin-bottom: 8px;
  text-transform: uppercase;
}

.tone-navy { --c: #132c5e; --bg: #e8effc; --bd: rgba(19, 44, 94, 0.28); }
.tone-green { --c: #047857; --bg: #ecfdf5; --bd: #a7f3d0; }
.tone-red { --c: #b91c1c; --bg: #fef2f2; --bd: #fecaca; }
.tone-amber { --c: #b45309; --bg: #fffbeb; --bd: #fde68a; }

/* Always animate immediately on mount — never stuck invisible */
.tv-item {
  animation: tvIn 0.48s cubic-bezier(0.22, 1, 0.36, 1) both;
  animation-delay: calc(var(--i, 0) * 90ms + 80ms);
}

@keyframes tvIn {
  from { opacity: 0; transform: translateY(10px) scale(0.97); }
  to { opacity: 1; transform: none; }
}

/* FLOW */
.tv-flow { display: flex; flex-wrap: wrap; align-items: stretch; gap: 8px; }
.tv-node {
  flex: 1 1 130px;
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 11px 12px;
  border-radius: 12px;
  background: var(--bg);
  border: 1px solid var(--bd);
  color: var(--c);
  animation:
    tvIn 0.48s cubic-bezier(0.22, 1, 0.36, 1) calc(var(--i, 0) * 90ms + 80ms) both,
    nodeFloat 4s ease-in-out calc(var(--i, 0) * 450ms + 600ms) infinite;
}

@keyframes nodeFloat {
  0%, 100% { transform: translateY(0); box-shadow: 0 2px 6px rgba(12, 29, 68, 0.04); }
  50% { transform: translateY(-3px); box-shadow: 0 8px 18px rgba(19, 44, 94, 0.12); }
}

.tv-k {
  align-self: flex-start;
  padding: 1px 8px;
  border-radius: 999px;
  background: var(--c);
  color: #fff;
  font-family: var(--font-mono);
  font-size: 0.7rem;
  font-weight: 800;
}
.tv-node strong { font-size: 0.86rem; color: var(--navy-900); }
.tv-node small { font-size: 0.74rem; color: var(--text-body); line-height: 1.35; font-family: var(--font-mono); }
.tv-arrow {
  align-self: center;
  font-weight: 800;
  color: var(--navy-600);
  animation: nudge 1.4s ease-in-out calc(var(--i, 0) * 200ms) infinite;
}
@keyframes nudge { 0%, 100% { transform: translateX(0); opacity: 0.65; } 50% { transform: translateX(4px); opacity: 1; } }

/* COMPARE */
.tv-compare { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
@media (max-width: 560px) { .tv-compare { grid-template-columns: 1fr; } }
.tv-side {
  padding: 11px 13px;
  border-radius: 12px;
  background: var(--bg);
  border: 1px solid var(--bd);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.tv-side:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 18px rgba(12, 29, 68, 0.08);
}
.tv-side strong { font-size: 0.85rem; color: var(--c); }
.tv-side ul { margin: 6px 0 0; padding-left: 16px; font-size: 0.78rem; color: var(--text-body); display: flex; flex-direction: column; gap: 3px; font-family: var(--font-mono); }

/* TREE */
.tv-tree { background: var(--navy-950); border-radius: 12px; padding: 10px 0; }
.tv-row { display: flex; align-items: center; gap: 10px; padding-block: 3px; font-family: var(--font-mono); font-size: 0.8rem; color: #e2e8f0; }
.tv-tag {
  padding: 1px 9px;
  border-radius: 999px;
  font-size: 0.68rem;
  font-weight: 800;
  background: var(--bg);
  color: var(--c);
  border: 1px solid var(--bd);
}

/* CHIPS */
.tv-chips { display: flex; flex-wrap: wrap; gap: 8px; }
.tv-chip {
  padding: 6px 12px;
  border-radius: 999px;
  background: var(--bg);
  border: 1px solid var(--bd);
  color: var(--c);
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 700;
}

/* BARS */
.tv-bars { display: flex; flex-direction: column; gap: 8px; }
.tv-barrow { display: grid; grid-template-columns: 150px 1fr auto; align-items: center; gap: 10px; font-size: 0.78rem; }
@media (max-width: 560px) { .tv-barrow { grid-template-columns: 1fr; } }
.tv-barlabel { font-family: var(--font-mono); color: var(--navy-900); font-weight: 700; }
.tv-barval { font-family: var(--font-mono); color: var(--text-muted); white-space: nowrap; }
.tv-track { height: 14px; border-radius: 999px; background: var(--navy-100); overflow: hidden; }
.tv-fill {
  height: 100%;
  width: var(--w);
  border-radius: 999px;
  background: var(--c);
  transform-origin: left center;
  animation: tvFill 2.8s cubic-bezier(0.22, 1, 0.36, 1) calc(var(--i, 0) * 180ms) infinite;
}
@keyframes tvFill {
  0% { transform: scaleX(0.06); opacity: 0.75; }
  45%, 88% { transform: scaleX(1); opacity: 1; }
  100% { transform: scaleX(0.06); opacity: 0.75; }
}

@media (prefers-reduced-motion: reduce) {
  .tv-item, .tv-node, .tv-arrow, .tv-fill { animation: none !important; opacity: 1 !important; transform: none !important; }
}
</style>
