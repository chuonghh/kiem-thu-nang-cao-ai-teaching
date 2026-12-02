<script setup>
import { ref, computed } from 'vue';
import { FileCode2, FolderOpen, Copy, Check, Terminal } from 'lucide-vue-next';
import { demoProjectFiles } from '../data/demoProjectFiles';

const selectedPath = ref(demoProjectFiles[3].path); // Default: Pages/BasePage.cs
const copied = ref(false);

const activeFile = computed(() =>
  demoProjectFiles.find((f) => f.path === selectedPath.value) || demoProjectFiles[0]
);

async function copyCode() {
  try {
    await navigator.clipboard.writeText(activeFile.value.content);
    copied.value = true;
    setTimeout(() => {
      copied.value = false;
    }, 1800);
  } catch {
    copied.value = false;
  }
}
</script>

<template>
  <div class="navy-card ide-shell">
    <div class="ide-topbar">
      <div class="ide-title">
        <FolderOpen class="mono-icon" :size="16" />
        <span>demo-dotnet-selenium / SauceDemo.Tests</span>
      </div>
      <div class="ide-cmd">
        <Terminal class="mono-icon" :size="14" />
        <code>dotnet test --logger "trx;LogFileName=results.trx"</code>
      </div>
    </div>

    <div class="ide-body">
      <aside class="ide-sidebar" aria-label="Cây thư mục dự án demo .NET">
        <button
          v-for="file in demoProjectFiles"
          :key="file.path"
          type="button"
          class="file-item"
          :class="{ 'is-selected': file.path === selectedPath }"
          @click="selectedPath = file.path"
        >
          <FileCode2 class="mono-icon" :size="15" />
          <span>{{ file.path }}</span>
        </button>
      </aside>

      <div class="ide-editor">
        <div class="editor-header">
          <div>
            <div class="editor-path">{{ activeFile.path }}</div>
            <div class="editor-desc">{{ activeFile.description }}</div>
          </div>
          <button type="button" class="copy-btn" @click="copyCode">
            <Check v-if="copied" class="mono-icon" :size="15" />
            <Copy v-else class="mono-icon" :size="15" />
            <span>{{ copied ? 'Đã chép' : 'Sao chép' }}</span>
          </button>
        </div>
        <pre class="code-block editor-code"><code>{{ activeFile.content }}</code></pre>
      </div>
    </div>
  </div>
</template>

<style scoped>
.ide-shell {
  overflow: hidden;
}

.ide-topbar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 12px 18px;
  background: var(--navy-900);
  border-bottom: 1px solid var(--navy-800);
}

.ide-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: var(--font-mono);
  font-size: 0.84rem;
  color: #ffffff;
  font-weight: 600;
}

.ide-cmd {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 5px 10px;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.18);
  font-size: 0.76rem;
  color: #e2e8f0;
}

.ide-body {
  display: grid;
  grid-template-columns: 270px 1fr;
  min-height: 440px;
  background: #ffffff;
}

@media (max-width: 860px) {
  .ide-body {
    grid-template-columns: 1fr;
  }
}

.ide-sidebar {
  background: var(--bg-subtle);
  border-right: 1px solid var(--border-subtle);
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.file-item {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  text-align: left;
  padding: 9px 11px;
  border: 1px solid transparent;
  border-radius: 8px;
  background: transparent;
  color: var(--text-body);
  font-family: var(--font-mono);
  font-size: 0.78rem;
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease;
}

.file-item:hover {
  background: var(--navy-100);
  color: var(--navy-900);
}

.file-item.is-selected {
  background: var(--navy-800);
  border-color: var(--navy-800);
  color: #ffffff;
}

.ide-editor {
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
}

.editor-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
}

.editor-path {
  font-family: var(--font-mono);
  font-size: 0.88rem;
  font-weight: 700;
  color: var(--navy-900);
}

.editor-desc {
  font-size: 0.83rem;
  color: var(--text-muted);
  margin-top: 2px;
}

.copy-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 12px;
  border-radius: 8px;
  background: var(--navy-100);
  border: 1px solid var(--border-strong);
  color: var(--navy-800);
  font-family: var(--font-sans);
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  flex-shrink: 0;
}

.copy-btn:hover {
  background: var(--navy-800);
  color: #ffffff;
}

.editor-code {
  flex: 1;
  max-height: 460px;
}
</style>
