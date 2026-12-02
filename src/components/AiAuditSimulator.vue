<script setup>
import { ref, watch } from 'vue';
import { ScanSearch, CheckCircle2, AlertTriangle, Play, RotateCcw, Cpu } from 'lucide-vue-next';

const props = defineProps({
  initialTab: {
    type: String,
    default: 'audit'
  }
});

const activeTab = ref(props.initialTab); // 'audit' | 'parallel'
watch(
  () => props.initialTab,
  (val) => {
    activeTab.value = val;
  }
);
const scanDone = ref(false);
const showFixed = ref(false);

const aiFindings = [
  {
    id: 1,
    rule: 'Điểm #1 — Locator thật trên DOM',
    severity: 'LỖI NGHIÊM TRỌNG',
    detail: 'AI tự bịa By.Id("btn-submit-login"). Trên trang saucedemo.com thật, ID là "login-button".'
  },
  {
    id: 2,
    rule: 'Điểm #2 — Cấm Thread.Sleep',
    severity: 'VI PHẠM Y3',
    detail: 'AI chèn Thread.Sleep(3000) gây chậm pipeline và flaky test. Phải thay bằng WebDriverWait.'
  },
  {
    id: 3,
    rule: 'Điểm #4 — Assert đúng nghiệp vụ',
    severity: 'SAI NGHIỆP VỤ',
    detail: 'AI kiểm tra By.Id("welcome-msg") không tồn tại. SauceDemo hiển thị tiêu đề "Products" ở [data-test="title"].'
  }
];

// Parallel Simulator State
const isRunning = ref(false);
const seqTime = ref(0);
const parTime = ref(0);
let timer = null;

const fixtures = [
  { name: 'LoginTests (6 ca)', duration: 9.2 },
  { name: 'InventoryTests (4 ca)', duration: 6.4 },
  { name: 'CartTests (3 ca)', duration: 5.1 },
  { name: 'CheckoutTests (4 ca)', duration: 7.3 }
];

const totalSeq = 28.0;
const totalPar = 9.8;

function runParallelSim() {
  if (isRunning.value) return;
  isRunning.value = true;
  seqTime.value = 0;
  parTime.value = 0;

  timer = setInterval(() => {
    if (parTime.value < totalPar) {
      parTime.value = Math.min(totalPar, +(parTime.value + 0.35).toFixed(2));
    }
    if (seqTime.value < totalSeq) {
      seqTime.value = Math.min(totalSeq, +(seqTime.value + 0.55).toFixed(2));
    } else {
      clearInterval(timer);
      isRunning.value = false;
    }
  }, 50);
}

function resetParallelSim() {
  clearInterval(timer);
  isRunning.value = false;
  seqTime.value = 0;
  parTime.value = 0;
}
</script>

<template>
  <div class="navy-card sim-wrapper">
    <div class="sim-header">
      <div role="tablist" aria-label="Mô phỏng giảng dạy tương tác" class="sim-tabs">
        <button
          type="button"
          role="tab"
          class="tab-btn"
          :aria-selected="activeTab === 'audit'"
          @click="activeTab = 'audit'"
        >
          <ScanSearch class="mono-icon" :size="16" />
          <span>Thẩm Định Code AI (Y7)</span>
        </button>
        <button
          type="button"
          role="tab"
          class="tab-btn"
          :aria-selected="activeTab === 'parallel'"
          @click="activeTab = 'parallel'"
        >
          <Cpu class="mono-icon" :size="16" />
          <span>So Sánh Tuần Tự vs Song Song (Y6)</span>
        </button>
      </div>
    </div>

    <!-- TAB 1: AI AUDIT SIMULATOR -->
    <div v-if="activeTab === 'audit'" role="tabpanel" class="sim-body">
      <div class="audit-toolbar">
        <p class="sim-desc">
          Mô phỏng quy trình <strong>"AI Soạn – Người Duyệt"</strong>: Quét nhanh đoạn code test do AI vừa sinh ra để phát hiện ảo giác (Hallucination).
        </p>
        <div class="btn-group">
          <button type="button" class="btn-navy" @click="scanDone = true; showFixed = false">
            <ScanSearch class="mono-icon" :size="16" />
            <span>Quét Lỗi AI (Checklist 6 Điểm)</span>
          </button>
          <button
            v-if="scanDone"
            type="button"
            class="btn-outline"
            @click="showFixed = !showFixed"
          >
            <CheckCircle2 class="mono-icon" :size="16" />
            <span>{{ showFixed ? 'Xem Lại Code AI Sai' : 'Xem Code Kỹ Sư Đã Sửa' }}</span>
          </button>
        </div>
      </div>

      <div class="audit-grid">
        <div>
          <div class="code-caption">
            {{ showFixed ? 'LoginTests.cs — ĐÃ THẨM ĐỊNH & SỬA CHUẨN POM' : 'AI_Generated_Draft.cs — CHƯA QUA KIỂM DUYỆT' }}
          </div>
          <pre v-if="!showFixed" class="code-block"><code>[Test]
public void Login_ValidUser_Test()
{
    driver.Navigate().GoToUrl("https://www.saucedemo.com/");
    driver.FindElement(By.Id("user-name")).SendKeys("standard_user");
    driver.FindElement(By.Id("password")).SendKeys("secret_sauce");
    <span class="hl-err">driver.FindElement(By.Id("btn-submit-login")).Click();</span> // ❌ Locator bịa!
    <span class="hl-err">Thread.Sleep(3000);</span>                                  // ❌ Vi phạm Y3!
    <span class="hl-err">var msg = driver.FindElement(By.Id("welcome-msg")).Text;</span> // ❌ Sai DOM!
    Assert.That(msg, Is.EqualTo("Welcome"));
}</code></pre>
          <pre v-else class="code-block"><code>[Test]
public void Login_ValidUser_ShouldOpenProductsPage()
{
    var loginPage = new LoginPage(Driver, Config.TimeoutSeconds);
    var inventoryPage = loginPage
        .Open(Config.BaseUrl)
        .LoginSuccess("standard_user", "secret_sauce");

    <span class="hl-ok">Assert.That(inventoryPage.IsLoaded(), Is.True);</span> // ✅ Explicit Wait + Đúng nghiệp vụ
}</code></pre>
        </div>

        <div class="findings-box">
          <div v-if="!scanDone" class="findings-empty">
            <ScanSearch class="mono-icon" :size="28" />
            <p>Nhấn <strong>"Quét Lỗi AI"</strong> để đối chiếu code với DOM thật của SauceDemo và quy chuẩn Framework.</p>
          </div>
          <div v-else class="findings-list">
            <div v-for="item in aiFindings" :key="item.id" class="finding-item">
              <div class="finding-head">
                <AlertTriangle class="mono-icon" :size="16" />
                <strong>{{ item.rule }}</strong>
                <span class="finding-tag">{{ item.severity }}</span>
              </div>
              <p>{{ item.detail }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- TAB 2: PARALLEL EXECUTION SIMULATOR -->
    <div v-else role="tabpanel" class="sim-body">
      <div class="audit-toolbar">
        <p class="sim-desc">
          Mô phỏng chạy 4 Test Fixtures (17 test cases) trên Chrome Headless: <strong>Tuần tự</strong> vs <strong>ParallelScope.Fixtures (3 workers)</strong>.
        </p>
        <div class="btn-group">
          <button type="button" class="btn-navy" @click="runParallelSim">
            <Play class="mono-icon" :size="16" />
            <span>{{ isRunning ? 'Đang chạy...' : 'Chạy Mô Phỏng So Sánh' }}</span>
          </button>
          <button type="button" class="btn-outline" @click="resetParallelSim">
            <RotateCcw class="mono-icon" :size="16" />
            <span>Đặt lại</span>
          </button>
        </div>
      </div>

      <div class="parallel-grid">
        <div class="sim-lane">
          <div class="lane-header">
            <span>Chạy Tuần Tự (Sequential · 1 Thread)</span>
            <span class="mono-num">{{ seqTime.toFixed(1) }}s / {{ totalSeq.toFixed(1) }}s</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill seq-fill" :style="{ width: `${(seqTime / totalSeq) * 100}%` }"></div>
          </div>
          <ul class="fixture-list">
            <li v-for="f in fixtures" :key="f.name">
              <span>{{ f.name }}</span>
              <span class="mono-num">{{ f.duration }}s</span>
            </li>
          </ul>
        </div>

        <div class="sim-lane">
          <div class="lane-header">
            <span>Chạy Song Song (ParallelScope.Fixtures · 3 Workers)</span>
            <span class="mono-num">{{ parTime.toFixed(1) }}s / {{ totalPar.toFixed(1) }}s</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill par-fill" :style="{ width: `${(parTime / totalPar) * 100}%` }"></div>
          </div>
          <div class="speedup-note">
            <CheckCircle2 class="mono-icon" :size="18" />
            <span>Tiết kiệm <strong>65% thời gian</strong> chờ phản hồi CI/CD — mỗi Fixture sở hữu 1 ChromeDriver độc lập trong BaseTest.</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.sim-wrapper {
  overflow: hidden;
}

.sim-header {
  padding: 14px 20px;
  border-bottom: 1px solid var(--border-subtle);
  background: var(--navy-50);
}

.sim-tabs {
  display: flex;
  gap: 8px;
  overflow-x: auto;
}

.sim-body {
  padding: 24px;
}

.audit-toolbar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  margin-bottom: 20px;
}

.sim-desc {
  margin: 0;
  color: var(--text-body);
  font-size: 0.92rem;
  max-width: 640px;
}

.btn-group {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.btn-navy,
.btn-outline {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  border-radius: 10px;
  font-family: var(--font-sans);
  font-size: 0.86rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s ease, border-color 0.2s ease, transform 0.15s ease;
}

.btn-navy {
  background: var(--navy-800);
  color: #ffffff;
  border: 1px solid var(--navy-800);
}

.btn-navy:hover {
  background: var(--navy-700);
  transform: translateY(-1px);
}

.btn-outline {
  background: #ffffff;
  color: var(--navy-800);
  border: 1px solid var(--border-strong);
}

.btn-outline:hover {
  background: var(--navy-50);
}

.audit-grid {
  display: grid;
  grid-template-columns: 1.25fr 1fr;
  gap: 20px;
}

@media (max-width: 920px) {
  .audit-grid {
    grid-template-columns: 1fr;
  }
}

.code-caption {
  font-family: var(--font-mono);
  font-size: 0.76rem;
  font-weight: 600;
  color: var(--navy-700);
  margin-bottom: 8px;
}

.hl-err {
  background: rgba(248, 113, 113, 0.2);
  border-left: 2px solid #f87171;
  padding-inline: 4px;
}

.hl-ok {
  background: rgba(52, 211, 153, 0.2);
  border-left: 2px solid #34d399;
  padding-inline: 4px;
}

.findings-box {
  background: var(--bg-subtle);
  border: 1px solid var(--border-subtle);
  border-radius: 12px;
  padding: 18px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.findings-empty {
  text-align: center;
  color: var(--text-muted);
  font-size: 0.9rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.findings-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.finding-item {
  padding: 12px 14px;
  border-radius: 10px;
  background: #ffffff;
  border: 1px solid var(--border-subtle);
}

.finding-head {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.85rem;
  color: var(--navy-900);
  margin-bottom: 4px;
}

.finding-tag {
  margin-left: auto;
  font-family: var(--font-mono);
  font-size: 0.7rem;
  font-weight: 700;
  padding: 2px 7px;
  border-radius: 6px;
  background: #fef2f2;
  color: #b91c1c;
  border: 1px solid #fecaca;
}

.finding-item p {
  margin: 0;
  font-size: 0.83rem;
  color: var(--text-body);
}

.parallel-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

@media (max-width: 820px) {
  .parallel-grid {
    grid-template-columns: 1fr;
  }
}

.sim-lane {
  background: var(--bg-subtle);
  border: 1px solid var(--border-subtle);
  border-radius: 12px;
  padding: 18px;
}

.lane-header {
  display: flex;
  justify-content: space-between;
  font-size: 0.88rem;
  font-weight: 700;
  color: var(--navy-900);
  margin-bottom: 10px;
}

.mono-num {
  font-family: var(--font-mono);
  color: var(--navy-700);
  font-weight: 700;
}

.progress-track {
  height: 12px;
  border-radius: 999px;
  background: var(--navy-100);
  overflow: hidden;
  margin-bottom: 16px;
}

.progress-fill {
  height: 100%;
  border-radius: 999px;
  transition: width 0.08s linear;
}

.seq-fill {
  background: linear-gradient(90deg, #64748b, #94a3b8);
}

.par-fill {
  background: linear-gradient(90deg, var(--navy-900), var(--navy-500));
}

.fixture-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 0.84rem;
  color: var(--text-body);
}

.fixture-list li {
  display: flex;
  justify-content: space-between;
  padding-bottom: 6px;
  border-bottom: 1px dashed var(--border-subtle);
}

.speedup-note {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 14px;
  border-radius: 10px;
  background: var(--navy-100);
  border: 1px solid rgba(19, 44, 94, 0.2);
  font-size: 0.86rem;
  color: var(--navy-900);
}
</style>
