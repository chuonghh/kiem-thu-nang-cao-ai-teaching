<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import {
  ShieldCheck,
  Sparkles,
  Layers,
  GitBranch,
  Terminal,
  BookOpen,
  Award,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  ArrowUp,
  MonitorPlay,
  ClipboardCheck,
  Home
} from 'lucide-vue-next';
import TiltCard3D from './components/TiltCard3D.vue';
import PomArchitecture3D from './components/PomArchitecture3D.vue';
import AiAuditSimulator from './components/AiAuditSimulator.vue';
import DemoProjectExplorer from './components/DemoProjectExplorer.vue';
import YIllustration from './components/YIllustration.vue';
import TheoryVisual from './components/TheoryVisual.vue';
import PracticeAnimation from './components/PracticeAnimation.vue';
import OverviewAnimation from './components/OverviewAnimation.vue';
import { theoryVisuals } from './data/theoryVisuals';
import {
  assignmentOverview,
  sectionVisuals,
  aiImpactMetrics,
  requirementPages
} from './data/curriculumData';

const pageOrder = [
  { id: 'overview', label: 'Tổng quan', shortTitle: 'Tổng quan môn học' },
  ...requirementPages.map((p) => ({
    id: p.id,
    label: p.id,
    shortTitle: `${p.id} · ${p.title}`
  }))
];

const activePageId = ref('overview');
const lightbox = ref(null);

// Scroll-reveal directive (IntersectionObserver + fallback so nothing ever stays hidden)
const vReveal = {
  mounted(el, binding) {
    el.classList.add('reveal');
    if (binding.value) el.style.setProperty('--d', `${binding.value}ms`);
    const show = () => el.classList.add('in');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            show();
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.02 }
    );
    io.observe(el);
    setTimeout(show, 380);
  }
};

const galleryMap = {
  Y1: [
    { image: '/images/roadmap-y1-y10.jpg', caption: 'Bắt đầu từ Y1: nền móng cho toàn bộ lộ trình 10 yêu cầu.' },
    { image: '/images/demo-saucedemo-architecture.svg', caption: 'Dự án mẫu hoàn chỉnh bạn sẽ xây dựng dần qua từng bài.' }
  ],
  Y2: [
    { image: '/images/demo-saucedemo-architecture.svg', caption: 'Luồng Login → Inventory → Cart → Checkout trên saucedemo.com.' },
    { image: '/images/ai-pair-testing.jpg', caption: 'Viết locator ổn định, kiểm chứng trên DOM thật.' }
  ],
  Y3: [
    { image: '/images/lab-audit-parallel.svg', caption: 'Chờ thông minh giúp test nhanh và ổn định hơn.' },
    { image: '/images/cicd-server.jpg', caption: 'Máy CI chậm hơn máy cá nhân — vì vậy cấm chờ cứng.' }
  ],
  Y4: [
    { image: '/images/demo-saucedemo-architecture.svg', caption: 'Cây thư mục Pages / Tests / Config theo chuẩn POM.' },
    { image: '/images/team-review.jpg', caption: 'POM giúp cả nhóm cùng bảo trì một bộ test.' }
  ],
  Y5: [
    { image: '/images/demo-saucedemo-architecture.svg', caption: 'TestData/*.json và appsettings.json tách khỏi mã nguồn.' },
    { image: '/images/roadmap-y1-y10.jpg', caption: 'Y5 hoàn thiện framework trước khi tăng tốc bằng AI.' }
  ],
  Y6: [
    { image: '/images/cicd-server.jpg', caption: 'Runner đa luồng thực thi nhiều Fixture đồng thời.' },
    { image: '/images/demo-saucedemo-architecture.svg', caption: 'Báo cáo .trx và screenshots/ là bằng chứng thực thi.' }
  ],
  Y7: [
    { image: '/images/ai-pair-testing.jpg', caption: 'AI soạn nhanh — kỹ sư QA là người duyệt cuối cùng.' },
    { image: '/images/lab-audit-parallel.svg', caption: 'Quét lỗi ảo giác AI bằng checklist 6 điểm.' }
  ],
  Y8: [
    { image: '/images/team-review.jpg', caption: 'Pull Request Review là thói quen của đội ngũ chuyên nghiệp.' },
    { image: '/images/roadmap-y1-y10.jpg', caption: 'Y8 mở đầu chặng đóng gói chuẩn Production.' }
  ],
  Y9: [
    { image: '/images/demo-saucedemo-architecture.svg', caption: 'Pipeline tự chạy toàn bộ test sau mỗi lần push.' },
    { image: '/images/team-review.jpg', caption: 'CI xanh là điều kiện để merge Pull Request.' }
  ],
  Y10: [
    { image: '/images/roadmap-y1-y10.jpg', caption: 'Tổng kết hành trình từ Y1 đến Y10.' },
    { image: '/images/ai-impact-workflow.jpg', caption: 'Đưa quy trình AI Soạn – Người Duyệt vào README.' }
  ]
};

const activeGallery = computed(() => galleryMap[activePageId.value] || []);

const currentIndex = computed(() =>
  pageOrder.findIndex((p) => p.id === activePageId.value)
);

const prevPage = computed(() =>
  currentIndex.value > 0 ? pageOrder[currentIndex.value - 1] : null
);

const nextPage = computed(() =>
  currentIndex.value < pageOrder.length - 1 ? pageOrder[currentIndex.value + 1] : null
);

const activeReqPage = computed(() =>
  requirementPages.find((p) => p.id === activePageId.value) || null
);

const progressPercent = computed(() =>
  Math.round(((currentIndex.value + 1) / pageOrder.length) * 100)
);

function goToPage(id) {
  activePageId.value = id;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function handleKeydown(e) {
  if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
  if (e.key === 'ArrowRight' && nextPage.value) {
    goToPage(nextPage.value.id);
  } else if (e.key === 'ArrowLeft' && prevPage.value) {
    goToPage(prevPage.value.id);
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown);
  window.addEventListener('scroll', onScroll, { passive: true });
});
onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown);
  window.removeEventListener('scroll', onScroll);
});

const showTop = ref(false);
function onScroll() {
  showTop.value = window.scrollY > 300;
}
function scrollTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
</script>

<template>
  <div class="app-shell">
    <div class="bg-orbs" aria-hidden="true">
      <span class="orb orb-a"></span>
      <span class="orb orb-b"></span>
    </div>
    <!-- Top Navigation Bar -->
    <header class="top-nav">
      <div class="container nav-inner">
        <button type="button" class="brand" @click="goToPage('overview')">
          <img class="brand-logo" src="/images/fpt-logo.png" alt="FPT Education – FPT Polytechnic" />
          <span class="brand-text">Kiểm thử nâng cao bằng AI</span>
        </button>

        <nav class="page-pills" aria-label="Điều hướng từng yêu cầu Y1 đến Y10">
          <button
            v-for="item in pageOrder"
            :key="item.id"
            type="button"
            class="pill-btn"
            :class="{ 'is-active': item.id === activePageId }"
            @click="goToPage(item.id)"
          >
            <Home v-if="item.id === 'overview'" class="mono-icon" :size="14" />
            <span>{{ item.label }}</span>
          </button>
        </nav>
      </div>
      <div class="progress-rail" aria-hidden="true">
        <div class="progress-bar" :style="{ width: `${progressPercent}%` }"></div>
      </div>
    </header>

    <main id="top" class="main-stage">
      <Transition name="page" mode="out-in">
      <!-- ==================== PAGE 0: OVERVIEW ==================== -->
      <div v-if="activePageId === 'overview'" key="overview">
        <!-- HERO SECTION -->
        <section class="hero-section">
          <div class="container hero-grid">
            <div class="hero-copy">
              <div class="badge-navy hero-stagger" style="--st: 0ms; margin-bottom: 16px;">
                <BookOpen class="mono-icon" :size="14" />
                <span>FPT Polytechnic · Assignment {{ assignmentOverview.weight }}</span>
              </div>
              <h1 class="hero-title hero-stagger" style="--st: 80ms;">
                {{ assignmentOverview.title }}
              </h1>
              <p class="hero-subtitle hero-stagger" style="--st: 160ms;">
                {{ assignmentOverview.subtitle }}. Xây dựng Framework Selenium NUnit chuẩn OOP từ con số 0 đến CI/CD GitHub Actions, kết hợp quy trình <strong>AI Soạn – Người Duyệt</strong>.
              </p>
              <div class="hero-actions hero-stagger" style="--st: 240ms;">
                <button type="button" class="btn-primary btn-pulse" @click="goToPage('Y1')">
                  <MonitorPlay class="mono-icon" :size="17" />
                  <span>Bắt đầu bài giảng (Y1)</span>
                  <ArrowRight class="mono-icon btn-arrow" :size="16" />
                </button>
                <button type="button" class="btn-secondary" @click="goToPage('Y10')">
                  <Terminal class="mono-icon" :size="17" />
                  <span>Xem Demo Dự án .NET 8 (Y10)</span>
                </button>
              </div>
              <div class="hero-meta-row hero-stagger" style="--st: 320ms;">
                <div class="meta-chip">
                  <CheckCircle2 class="mono-icon" :size="15" />
                  <span>Web mục tiêu: saucedemo.com</span>
                </div>
                <div class="meta-chip">
                  <GitBranch class="mono-icon" :size="15" />
                  <span>10 Trang Yêu Cầu (Y1 – Y10) · Dùng nút hoặc phím ← →</span>
                </div>
              </div>
            </div>

            <div class="hero-visual tilt-stage hero-stagger" style="--st: 180ms;">
              <TiltCard3D class="hero-photo-card float-slow">
                <div class="photo-frame hero-photo-frame">
                  <img
                    src="/images/hero-qa-engineer.jpg"
                    alt="Kỹ sư QA đang lập trình kiểm thử tự động .NET và Selenium trong phòng lab"
                  />
                  <div class="hero-live-pill">
                    <span class="live-dot"></span>
                    <span>.NET 8 · Selenium 4 · NUnit 4</span>
                  </div>
                  <div class="photo-caption">
                    Thực chiến Automation Testing: Kiểm soát 100% locator & Explicit Wait trên DOM thật
                  </div>
                </div>
              </TiltCard3D>
            </div>
          </div>
        </section>

        <!-- ANIMATED 4-STAGE JOURNEY BANNER -->
        <section v-reveal class="journey-section">
          <div class="container">
            <OverviewAnimation @navigate="goToPage" />
          </div>
        </section>

        <!-- SECTION 1: AI EFFICIENCY & VALUE -->
        <section class="section-block section-tinted">
          <div class="container">
            <div v-reveal class="section-head">
              <div class="badge-navy">
                <Sparkles class="mono-icon" :size="14" />
                <span>Giá Trị Thực Tiễn</span>
              </div>
              <h2>Kiểm Thử Nâng Cao Có Hỗ Trợ AI Mang Lại Hiệu Quả Gì?</h2>
              <p>
                AI không thay thế kỹ sư kiểm thử — AI khuếch đại năng suất ở các tác vụ lặp lại, giúp kỹ sư dành toàn lực cho kiến trúc Framework, kiểm thử biên và thẩm định rủi ro nghiệp vụ.
              </p>
            </div>

            <div v-reveal="80" class="navy-card visual-feature-card">
              <div class="photo-frame visual-feature-photo">
                <img :src="sectionVisuals.aiImpact.image" :alt="sectionVisuals.aiImpact.alt" />
                <div class="photo-caption">{{ sectionVisuals.aiImpact.caption }}</div>
              </div>
              <div class="visual-feature-body">
                <span class="badge-navy" style="margin-bottom: 10px;">{{ sectionVisuals.aiImpact.badge }}</span>
                <h3>{{ sectionVisuals.aiImpact.title }}</h3>
                <ul class="feature-list">
                  <li v-for="(item, idx) in sectionVisuals.aiImpact.highlights" :key="idx">{{ item }}</li>
                </ul>
              </div>
            </div>

            <div class="metrics-grid">
              <TiltCard3D
                v-for="(item, idx) in aiImpactMetrics"
                :key="item.label"
                v-reveal="idx * 90"
                class="metric-card metric-animated"
              >
                <div class="tilt-depth-2 metric-value">{{ item.metric }}</div>
                <h3 class="tilt-depth-1 metric-label">{{ item.label }}</h3>
                <p class="metric-detail">{{ item.detail }}</p>
              </TiltCard3D>
            </div>
          </div>
        </section>

        <!-- SECTION 2: 10 REQUIREMENTS & RUBRIC -->
        <section class="section-block">
          <div class="container">
            <div v-reveal class="section-head">
              <div class="badge-navy">
                <Award class="mono-icon" :size="14" />
                <span>Bản Đồ Assignment</span>
              </div>
              <h2>Lộ Trình 10 Yêu Cầu Tăng Dần (Y1 – Y10) & Thang Điểm</h2>
              <p>
                Nguyên tắc xuyên suốt: <strong>{{ assignmentOverview.corePrinciple }}</strong>. Nhấn trực tiếp vào từng yêu cầu bên dưới để mở trang bài giảng chi tiết.
              </p>
            </div>

            <div v-reveal="80" class="navy-card visual-feature-card is-reversed">
              <div class="photo-frame visual-feature-photo">
                <img :src="sectionVisuals.roadmap.image" :alt="sectionVisuals.roadmap.alt" />
                <div class="photo-caption">{{ sectionVisuals.roadmap.caption }}</div>
              </div>
              <div class="visual-feature-body">
                <span class="badge-navy" style="margin-bottom: 10px;">{{ sectionVisuals.roadmap.badge }}</span>
                <h3>{{ sectionVisuals.roadmap.title }}</h3>
                <ul class="feature-list">
                  <li v-for="(item, idx) in sectionVisuals.roadmap.highlights" :key="idx">{{ item }}</li>
                </ul>
              </div>
            </div>

            <div v-reveal="120" class="navy-card table-card">
              <div class="table-scroll">
                <table class="req-table">
                  <thead>
                    <tr>
                      <th>Mã</th>
                      <th>Chặng</th>
                      <th>Nội dung yêu cầu</th>
                      <th>Tiêu chí đạt cốt lõi</th>
                      <th>Bài giảng</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr
                      v-for="req in assignmentOverview.requirements"
                      :key="req.id"
                      class="clickable-row"
                      @click="goToPage(req.id)"
                    >
                      <td class="mono-cell">{{ req.id }}</td>
                      <td class="muted-cell">{{ req.lab }}</td>
                      <td class="strong-cell">{{ req.name }}</td>
                      <td>{{ req.criteria }}</td>
                      <td>
                        <button
                          type="button"
                          class="row-open-btn"
                          @click.stop="goToPage(req.id)"
                        >
                          <span>Mở {{ req.id }}</span>
                          <ArrowRight class="mono-icon" :size="14" />
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div class="rubric-grid">
              <div
                v-for="(g, idx) in assignmentOverview.gradingScale"
                :key="g.grade"
                v-reveal="idx * 90"
                class="navy-card rubric-card rubric-animated"
              >
                <div class="rubric-top">
                  <span class="rubric-grade">Hạng {{ g.grade }}</span>
                  <span class="rubric-range">{{ g.range }}</span>
                </div>
                <p>{{ g.summary }}</p>
              </div>
            </div>
          </div>
        </section>
      </div>

      <!-- ==================== PAGES Y1 – Y10 ==================== -->
      <article v-else-if="activeReqPage" :key="activeReqPage.id" class="req-page">
        <div class="container">
          <!-- Page Hero Card -->
          <div class="navy-card req-hero-card">
            <div class="req-hero-grid">
              <div class="req-hero-copy">
                <div class="req-badges">
                  <span class="badge-solid">{{ activeReqPage.id }}</span>
                  <span class="badge-navy">{{ activeReqPage.lab }}</span>
                </div>
                <h1 class="req-page-title">{{ activeReqPage.title }}</h1>
                <p class="req-page-tagline">{{ activeReqPage.tagline }}</p>
                <div class="criteria-banner">
                  <CheckCircle2 class="mono-icon" :size="18" />
                  <div>
                    <strong>Tiêu chí đạt cốt lõi:</strong> {{ activeReqPage.criteria }}
                  </div>
                </div>
              </div>

              <div class="photo-frame req-hero-photo">
                <img :src="activeReqPage.image" :alt="activeReqPage.title" />
                <div class="photo-caption">{{ activeReqPage.imageCaption }}</div>
              </div>
            </div>
          </div>

          <!-- Animated Illustration -->
          <section v-reveal class="req-subsection">
            <div class="navy-card illustration-card">
              <YIllustration :id="activeReqPage.id" />
            </div>
          </section>

          <!-- Theory Columns -->
          <section v-reveal class="req-subsection">
            <div class="subhead">
              <BookOpen class="mono-icon" :size="18" />
              <h2>Lý Thuyết Trọng Tâm</h2>
            </div>
            <div class="theory-columns">
              <div v-for="(block, bi) in activeReqPage.theoryBlocks" :key="block.heading" v-reveal="bi * 120" class="navy-card theory-box">
                <h3>{{ block.heading }}</h3>
                <ul>
                  <li v-for="(pt, i) in block.points" :key="i">{{ pt }}</li>
                </ul>
                <TheoryVisual
                  v-if="theoryVisuals[`${activeReqPage.id}-${bi}`]"
                  :scene="theoryVisuals[`${activeReqPage.id}-${bi}`]"
                />
              </div>
            </div>
          </section>

          <!-- Optional Embedded Interactive Widget -->
          <section v-if="activeReqPage.widget" v-reveal class="req-subsection">
            <div v-if="activeReqPage.widget === 'pom3d'">
              <div class="subhead">
                <Layers class="mono-icon" :size="18" />
                <h2>Mô Hình 3D Tương Tác: Kiến Trúc 4 Tầng POM</h2>
              </div>
              <PomArchitecture3D />
            </div>

            <div v-else-if="activeReqPage.widget === 'parallel'">
              <div class="subhead">
                <Sparkles class="mono-icon" :size="18" />
                <h2>Phòng Lab Tương Tác: Đo Tốc Độ Chạy Song Song (Y6)</h2>
              </div>
              <AiAuditSimulator initial-tab="parallel" />
            </div>

            <div v-else-if="activeReqPage.widget === 'audit'">
              <div class="subhead">
                <Sparkles class="mono-icon" :size="18" />
                <h2>Phòng Lab Tương Tác: Bắt Lỗi Ảo Giác AI (Y7)</h2>
              </div>
              <AiAuditSimulator initial-tab="audit" />
            </div>

            <div v-else-if="activeReqPage.widget === 'demo'">
              <div class="subhead">
                <Terminal class="mono-icon" :size="18" />
                <h2>Trình Duyệt Mã Nguồn Dự Án Demo SauceDemo.Tests (.NET 8)</h2>
              </div>
              <DemoProjectExplorer />
            </div>
          </section>

          <!-- Practical Exercise -->
          <section v-if="activeReqPage.practiceExercise" v-reveal class="req-subsection">
            <div class="practice-card">
              <div class="practice-head">
                <ClipboardCheck class="mono-icon" :size="20" />
                <h3>{{ activeReqPage.practiceExercise.title }}</h3>
              </div>
              <p class="practice-scenario">
                <strong>Tình huống:</strong> {{ activeReqPage.practiceExercise.scenario }}
              </p>
              <ol class="practice-steps">
                <li v-for="(step, idx) in activeReqPage.practiceExercise.steps" :key="idx" class="step-item" :style="{ '--i': idx }">{{ step }}</li>
              </ol>
              <div class="practice-outcome">
                <strong>Kết quả đạt chuẩn:</strong> {{ activeReqPage.practiceExercise.expectedOutcome }}
              </div>
              <PracticeAnimation :id="activeReqPage.id" />
            </div>
          </section>

          <!-- Code Example -->
          <section v-reveal class="req-subsection">
            <div class="code-title-bar">
              <Terminal class="mono-icon" :size="16" />
              <span>{{ activeReqPage.codeTitle }}</span>
            </div>
            <pre class="code-block"><code>{{ activeReqPage.code }}</code></pre>
          </section>

          <!-- Gallery -->
          <section v-reveal class="req-subsection">
            <div class="subhead">
              <Layers class="mono-icon" :size="18" />
              <h2>Thư Viện Hình Minh Họa (nhấn để phóng to)</h2>
            </div>
            <div class="gallery-grid">
              <button
                v-for="(g, gi) in [{ image: activeReqPage.image, caption: activeReqPage.imageCaption }, ...activeGallery]"
                :key="gi"
                type="button"
                class="gallery-tile"
                @click="lightbox = g"
              >
                <img :src="g.image" :alt="g.caption" loading="lazy" />
                <span class="gallery-cap">{{ g.caption }}</span>
              </button>
            </div>
          </section>
        </div>
      </article>
      </Transition>

      <!-- ==================== BOTTOM PAGE NAVIGATION ==================== -->
      <section class="pager-section">
        <div class="container">
          <div class="navy-card pager-bar">
            <button
              type="button"
              class="pager-btn"
              :disabled="!prevPage"
              @click="prevPage && goToPage(prevPage.id)"
            >
              <ArrowLeft class="mono-icon" :size="18" />
              <div class="pager-btn-text">
                <span class="pager-hint">Trang trước</span>
                <strong>{{ prevPage ? prevPage.shortTitle : 'Đang ở trang đầu' }}</strong>
              </div>
            </button>

            <div class="pager-center">
              <span class="pager-count">Trang {{ currentIndex + 1 }} / {{ pageOrder.length }}</span>
              <button
                v-if="activePageId !== 'overview'"
                type="button"
                class="overview-link"
                @click="goToPage('overview')"
              >
                <Home class="mono-icon" :size="14" />
                <span>Về Tổng quan</span>
              </button>
            </div>

            <button
              type="button"
              class="pager-btn pager-btn-next"
              :disabled="!nextPage"
              @click="nextPage && goToPage(nextPage.id)"
            >
              <div class="pager-btn-text text-right">
                <span class="pager-hint">Trang tiếp theo</span>
                <strong>{{ nextPage ? nextPage.shortTitle : 'Hoàn thành Y10' }}</strong>
              </div>
              <ArrowRight class="mono-icon" :size="18" />
            </button>
          </div>
        </div>
      </section>
    </main>

    <Transition name="fade">
      <div v-if="lightbox" class="lightbox" @click="lightbox = null">
        <figure class="lightbox-fig" @click.stop>
          <img :src="lightbox.image" :alt="lightbox.caption" />
          <figcaption>{{ lightbox.caption }}</figcaption>
          <button type="button" class="lightbox-close" @click="lightbox = null">Đóng ✕</button>
        </figure>
      </div>
    </Transition>

    <Transition name="totop">
      <button v-if="showTop" type="button" class="to-top" aria-label="Lên đầu trang" @click="scrollTop">
        <ArrowUp class="mono-icon" :size="16" />
        <span>Top</span>
      </button>
    </Transition>

    <footer class="site-footer">
      <div class="container footer-inner">
        <span>Bài Giảng: Thầy Hồ Hoàng Chương</span>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.top-nav {
  position: sticky;
  top: 0;
  z-index: 40;
  background: rgba(255, 255, 255, 0.94);
  backdrop-filter: blur(14px);
  border-bottom: 1px solid var(--border-subtle);
}

.nav-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  min-height: 64px;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  border: none;
  background: transparent;
  padding: 0;
  cursor: pointer;
  color: var(--navy-900);
  font-family: var(--font-sans);
  font-weight: 800;
  font-size: 1rem;
  letter-spacing: -0.01em;
  flex-shrink: 0;
}

.brand-logo {
  height: 40px;
  width: auto;
  display: block;
}

.brand-text {
  padding-left: 12px;
  border-left: 2px solid var(--border-strong);
  color: var(--navy-800);
  font-weight: 800;
  font-size: 1.02rem;
}

.brand-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border-radius: 10px;
  background: var(--navy-800);
  color: #ffffff;
}

.brand-sub {
  font-weight: 600;
  color: var(--navy-600);
}

.page-pills {
  display: flex;
  align-items: center;
  gap: 6px;
  overflow-x: auto;
  padding-block: 6px;
}

.pill-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 7px 12px;
  border-radius: 999px;
  border: 1px solid var(--border-subtle);
  background: #ffffff;
  color: var(--navy-800);
  font-family: var(--font-sans);
  font-size: 0.82rem;
  font-weight: 700;
  cursor: pointer;
  white-space: nowrap;
  transition: background 0.18s ease, color 0.18s ease, border-color 0.18s ease, transform 0.15s ease;
}

.pill-btn:hover {
  background: var(--navy-100);
  border-color: var(--navy-700);
}

.pill-btn.is-active {
  background: var(--navy-800);
  border-color: var(--navy-800);
  color: #ffffff;
  box-shadow: 0 4px 12px rgba(19, 44, 94, 0.24);
}

.progress-rail {
  height: 3px;
  background: var(--navy-100);
}

.progress-bar {
  height: 100%;
  background: linear-gradient(90deg, var(--navy-900), var(--navy-500));
  transition: width 0.3s ease;
}

.main-stage {
  min-height: calc(100vh - 140px);
}

/* HERO */
.hero-section {
  padding: 56px 0 48px;
}

.hero-grid {
  display: grid;
  grid-template-columns: 1.1fr 0.95fr;
  gap: 40px;
  align-items: center;
}

@media (max-width: 960px) {
  .hero-grid {
    grid-template-columns: 1fr;
  }
}

.hero-title {
  margin: 0 0 16px;
  font-size: clamp(2rem, 3.6vw, 3rem);
  line-height: 1.15;
  font-weight: 800;
  letter-spacing: -0.025em;
  color: var(--navy-900);
}

.hero-subtitle {
  margin: 0 0 26px;
  font-size: 1.03rem;
  color: var(--text-body);
  max-width: 580px;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 22px;
}

.btn-primary,
.btn-secondary {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  padding: 12px 20px;
  border-radius: 12px;
  font-family: var(--font-sans);
  font-weight: 700;
  font-size: 0.92rem;
  cursor: pointer;
  transition: transform 0.18s ease, background 0.2s ease, border-color 0.2s ease;
}

.btn-primary {
  background: var(--navy-800);
  color: #ffffff;
  border: 1px solid var(--navy-800);
  box-shadow: 0 8px 20px rgba(19, 44, 94, 0.22);
}

.btn-primary:hover {
  background: var(--navy-700);
  transform: translateY(-2px);
}

.btn-secondary {
  background: #ffffff;
  color: var(--navy-800);
  border: 1px solid var(--border-strong);
}

.btn-secondary:hover {
  background: var(--navy-50);
  border-color: var(--navy-700);
}

.hero-meta-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}

.meta-chip {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 0.84rem;
  font-weight: 500;
  color: var(--text-muted);
}

.hero-photo-card {
  padding: 10px;
}

.hero-photo-frame {
  aspect-ratio: 16 / 11;
}

/* SECTIONS */
.section-block {
  padding: 48px 0;
}

.section-tinted {
  background: var(--bg-subtle);
  border-top: 1px solid var(--border-subtle);
  border-bottom: 1px solid var(--border-subtle);
}

.section-head {
  margin-bottom: 26px;
  max-width: 780px;
}

.section-head h2 {
  margin: 10px 0 10px;
  font-size: clamp(1.5rem, 2.5vw, 2rem);
  font-weight: 800;
  color: var(--navy-900);
  letter-spacing: -0.015em;
}

.section-head p {
  margin: 0;
  color: var(--text-body);
  font-size: 0.96rem;
}

/* VISUAL FEATURE CARD */
.visual-feature-card {
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  gap: 24px;
  align-items: center;
  padding: 20px;
  margin-bottom: 24px;
}

.visual-feature-card.is-reversed .visual-feature-photo {
  order: 2;
}

.visual-feature-card.is-reversed .visual-feature-body {
  order: 1;
}

@media (max-width: 900px) {
  .visual-feature-card {
    grid-template-columns: 1fr;
  }

  .visual-feature-card.is-reversed .visual-feature-photo,
  .visual-feature-card.is-reversed .visual-feature-body {
    order: initial;
  }
}

.visual-feature-photo {
  aspect-ratio: 16 / 9;
}

.visual-feature-body h3 {
  margin: 0 0 12px;
  font-size: 1.18rem;
  line-height: 1.35;
  color: var(--navy-900);
}

.feature-list {
  margin: 0;
  padding-left: 18px;
  display: flex;
  flex-direction: column;
  gap: 9px;
  font-size: 0.88rem;
  color: var(--text-body);
}

/* METRICS */
.metrics-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;
}

@media (max-width: 1024px) {
  .metrics-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 600px) {
  .metrics-grid {
    grid-template-columns: 1fr;
  }
}

.metric-card {
  padding: 22px;
  height: 100%;
}

.metric-value {
  font-family: var(--font-mono);
  font-size: 1.9rem;
  font-weight: 800;
  color: var(--navy-800);
  margin-bottom: 8px;
}

.metric-label {
  margin: 0 0 8px;
  font-size: 1rem;
  font-weight: 700;
  color: var(--navy-900);
}

.metric-detail {
  margin: 0;
  font-size: 0.86rem;
  color: var(--text-body);
}

/* TABLE & RUBRIC */
.table-card {
  overflow: hidden;
  margin-bottom: 20px;
}

.table-scroll {
  overflow-x: auto;
}

.req-table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
  font-size: 0.88rem;
}

.req-table th {
  padding: 14px 16px;
  background: var(--navy-900);
  color: #ffffff;
  font-weight: 700;
  white-space: nowrap;
}

.req-table td {
  padding: 13px 16px;
  border-bottom: 1px solid var(--border-subtle);
  color: var(--text-body);
  vertical-align: middle;
}

.clickable-row {
  cursor: pointer;
  transition: background 0.16s ease;
}

.clickable-row:hover td {
  background: var(--navy-50);
}

.mono-cell {
  font-family: var(--font-mono);
  color: var(--navy-800) !important;
  font-weight: 700;
  white-space: nowrap;
}

.muted-cell {
  color: var(--text-muted) !important;
  white-space: nowrap;
}

.strong-cell {
  color: var(--navy-900) !important;
  font-weight: 700;
}

.row-open-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 6px 11px;
  border-radius: 8px;
  border: 1px solid var(--border-strong);
  background: var(--navy-50);
  color: var(--navy-800);
  font-family: var(--font-sans);
  font-size: 0.78rem;
  font-weight: 700;
  cursor: pointer;
  white-space: nowrap;
  transition: background 0.16s ease, color 0.16s ease;
}

.row-open-btn:hover {
  background: var(--navy-800);
  color: #ffffff;
}

.rubric-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

@media (max-width: 960px) {
  .rubric-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 560px) {
  .rubric-grid {
    grid-template-columns: 1fr;
  }
}

.rubric-card {
  padding: 18px;
}

.rubric-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.rubric-grade {
  font-weight: 800;
  font-size: 1rem;
  color: var(--navy-900);
}

.rubric-range {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--navy-700);
  background: var(--navy-100);
  padding: 2px 8px;
  border-radius: 6px;
}

.rubric-card p {
  margin: 0;
  font-size: 0.84rem;
  color: var(--text-body);
}

/* ==================== REQUIREMENT PAGE (Y1 – Y10) ==================== */
.req-page {
  padding: 36px 0 12px;
}

.req-hero-card {
  padding: 26px;
  margin-bottom: 28px;
  border-top: 4px solid var(--navy-800);
}

.req-hero-grid {
  display: grid;
  grid-template-columns: 1.15fr 0.95fr;
  gap: 28px;
  align-items: center;
}

@media (max-width: 900px) {
  .req-hero-grid {
    grid-template-columns: 1fr;
  }
}

.req-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 14px;
}

.badge-solid {
  display: inline-flex;
  align-items: center;
  padding: 5px 13px;
  border-radius: 999px;
  font-family: var(--font-mono);
  font-size: 0.8rem;
  font-weight: 800;
  background: var(--navy-800);
  color: #ffffff;
}

.req-page-title {
  margin: 0 0 12px;
  font-size: clamp(1.55rem, 2.7vw, 2.2rem);
  line-height: 1.2;
  font-weight: 800;
  color: var(--navy-900);
}

.req-page-tagline {
  margin: 0 0 18px;
  font-size: 0.98rem;
  color: var(--text-body);
}

.criteria-banner {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 13px 15px;
  border-radius: 12px;
  background: var(--navy-50);
  border: 1px solid rgba(19, 44, 94, 0.2);
  color: var(--navy-900);
  font-size: 0.88rem;
}

.req-hero-photo {
  aspect-ratio: 16 / 10;
}

.req-subsection {
  margin-bottom: 28px;
}

.subhead {
  display: flex;
  align-items: center;
  gap: 9px;
  color: var(--navy-800);
  margin-bottom: 14px;
}

.subhead h2 {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 800;
  color: var(--navy-900);
}

.theory-columns {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 18px;
}

@media (max-width: 820px) {
  .theory-columns {
    grid-template-columns: 1fr;
  }
}

.theory-box {
  padding: 20px 22px;
}

.theory-box h3 {
  margin: 0 0 12px;
  font-size: 1rem;
  font-weight: 700;
  color: var(--navy-900);
}

.theory-box ul {
  margin: 0;
  padding-left: 18px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 0.89rem;
  color: var(--text-body);
}

.practice-card {
  background: var(--navy-50);
  border: 1px solid rgba(19, 44, 94, 0.22);
  border-left: 4px solid var(--navy-800);
  border-radius: 14px;
  padding: 22px 24px;
}

.practice-head {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--navy-800);
  margin-bottom: 10px;
}

.practice-head h3 {
  margin: 0;
  font-size: 1.08rem;
  color: var(--navy-900);
}

.practice-scenario {
  margin: 0 0 12px;
  font-size: 0.91rem;
  color: var(--text-body);
}

.practice-scenario strong,
.practice-outcome strong {
  color: var(--navy-900);
}

.practice-steps {
  margin: 0 0 14px;
  padding-left: 20px;
  display: flex;
  flex-direction: column;
  gap: 7px;
  font-size: 0.89rem;
  color: var(--text-body);
}

.practice-outcome {
  padding: 11px 14px;
  border-radius: 10px;
  background: #ecfdf5;
  border: 1px solid #a7f3d0;
  font-size: 0.87rem;
  color: #065f46;
}

.practice-outcome strong {
  color: #064e3b;
}

.code-title-bar {
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: var(--font-mono);
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--navy-800);
  margin-bottom: 8px;
}

/* ==================== BOTTOM PAGER ==================== */
.pager-section {
  padding: 16px 0 40px;
}

.pager-bar {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 16px;
  padding: 16px 20px;
}

@media (max-width: 780px) {
  .pager-bar {
    grid-template-columns: 1fr;
  }
}

.pager-btn {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border-radius: 12px;
  border: 1px solid var(--border-strong);
  background: #ffffff;
  color: var(--navy-900);
  font-family: var(--font-sans);
  text-align: left;
  cursor: pointer;
  transition: background 0.18s ease, border-color 0.18s ease, transform 0.15s ease;
}

.pager-btn:hover:not(:disabled) {
  background: var(--navy-50);
  border-color: var(--navy-800);
  transform: translateY(-1px);
}

.pager-btn-next {
  justify-content: flex-end;
  background: var(--navy-800);
  border-color: var(--navy-800);
  color: #ffffff;
}

.pager-btn-next:hover:not(:disabled) {
  background: var(--navy-700);
  border-color: var(--navy-700);
}

.pager-btn-next .pager-hint {
  color: var(--ice-200);
}

.pager-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.pager-btn-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.pager-btn-text strong {
  font-size: 0.88rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 280px;
}

.text-right {
  text-align: right;
}

.pager-hint {
  font-size: 0.74rem;
  color: var(--text-muted);
  font-weight: 600;
}

.pager-center {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}

.pager-count {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--navy-800);
}

.overview-link {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 10px;
  border-radius: 8px;
  border: 1px solid var(--border-subtle);
  background: var(--navy-50);
  color: var(--navy-800);
  font-family: var(--font-sans);
  font-size: 0.76rem;
  font-weight: 700;
  cursor: pointer;
}

.overview-link:hover {
  background: var(--navy-100);
}

/* ==================== ANIMATION & VISUAL EXTRAS ==================== */
.bg-orbs {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  overflow: hidden;
}

.orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(70px);
  opacity: 0.22;
  background: radial-gradient(circle, #3366cc, transparent 70%);
  animation: orbDrift 18s ease-in-out infinite;
}

.orb-a { width: 420px; height: 420px; top: -120px; left: -80px; }
.orb-b { width: 360px; height: 360px; bottom: -100px; right: -60px; animation-delay: -9s; background: radial-gradient(circle, #132c5e, transparent 70%); }

@keyframes orbDrift {
  0%, 100% { transform: translate(0, 0) scale(1); }
  50% { transform: translate(60px, 40px) scale(1.15); }
}

.top-nav, .main-stage, .site-footer { position: relative; z-index: 1; }
.top-nav { position: sticky; top: 0; z-index: 60; }

.to-top {
  position: fixed;
  right: 24px;
  bottom: 24px;
  z-index: 70;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 11px 16px;
  border: none;
  border-radius: 999px;
  background: var(--navy-800);
  color: #fff;
  font-family: var(--font-sans);
  font-size: 0.82rem;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 10px 24px rgba(19, 44, 94, 0.35);
  transition: transform 0.18s ease, background 0.18s ease;
}

.to-top:hover { background: var(--navy-700); transform: translateY(-3px); }
.totop-enter-active, .totop-leave-active { transition: opacity 0.25s ease, transform 0.25s ease; }
.totop-enter-from, .totop-leave-to { opacity: 0; transform: translateY(16px); }

.page-enter-active, .page-leave-active { transition: opacity 0.28s ease, transform 0.28s ease; }
.page-enter-from { opacity: 0; transform: translateX(28px); }
.page-leave-to { opacity: 0; transform: translateX(-28px); }

.fade-enter-active, .fade-leave-active { transition: opacity 0.2s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

.reveal {
  opacity: 0;
  transform: translateY(28px);
  transition: opacity 0.6s ease var(--d, 0ms), transform 0.6s cubic-bezier(0.22, 1, 0.36, 1) var(--d, 0ms);
}

.reveal.in {
  opacity: 1;
  transform: none;
}

.illustration-card {
  position: relative;
  padding: 12px;
  overflow: hidden;
}

.live-chip {
  position: absolute;
  top: 22px;
  right: 22px;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 5px 11px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.92);
  border: 1px solid var(--border-subtle);
  font-size: 0.74rem;
  font-weight: 700;
  color: var(--navy-800);
}

.live-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #10b981;
  animation: livePulse 1.4s ease-in-out infinite;
}

@keyframes livePulse {
  0% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.6); }
  70% { box-shadow: 0 0 0 9px rgba(16, 185, 129, 0); }
  100% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0); }
}

.step-item {
  opacity: 0;
  transform: translateX(-16px);
}

.in .step-item {
  animation: stepIn 0.5s cubic-bezier(0.22, 1, 0.36, 1) both;
  animation-delay: calc(var(--i) * 140ms + 200ms);
}

@keyframes stepIn {
  to { opacity: 1; transform: none; }
}

.req-hero-card { animation: heroGlow 4s ease-in-out infinite; }

@keyframes heroGlow {
  0%, 100% { box-shadow: 0 10px 30px rgba(12, 29, 68, 0.06); }
  50% { box-shadow: 0 16px 42px rgba(51, 102, 204, 0.2); }
}

.badge-solid { animation: badgeBounce 2.6s ease-in-out infinite; }

@keyframes badgeBounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-3px); }
}

.gallery-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

@media (max-width: 820px) {
  .gallery-grid { grid-template-columns: 1fr; }
}

.gallery-tile {
  position: relative;
  padding: 0;
  border: 1px solid var(--border-subtle);
  border-radius: 14px;
  overflow: hidden;
  cursor: zoom-in;
  background: var(--navy-950);
  aspect-ratio: 16 / 10;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.gallery-tile:hover {
  transform: translateY(-4px);
  box-shadow: 0 16px 34px rgba(12, 29, 68, 0.22);
}

.gallery-tile img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.5s ease;
}

.gallery-tile:hover img { transform: scale(1.06); }

.gallery-cap {
  position: absolute;
  inset-inline: 0;
  bottom: 0;
  padding: 28px 12px 10px;
  text-align: left;
  font-family: var(--font-sans);
  font-size: 0.78rem;
  color: #f8fafc;
  background: linear-gradient(180deg, transparent, rgba(7, 18, 43, 0.9));
}

.lightbox {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: rgba(7, 18, 43, 0.82);
  backdrop-filter: blur(6px);
  cursor: zoom-out;
}

.lightbox-fig {
  position: relative;
  margin: 0;
  max-width: min(1100px, 94vw);
  cursor: default;
}

.lightbox-fig img {
  display: block;
  width: 100%;
  max-height: 78vh;
  object-fit: contain;
  border-radius: 14px;
  background: #fff;
  animation: lbZoom 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}

@keyframes lbZoom {
  from { transform: scale(0.9); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}

.lightbox-fig figcaption {
  margin-top: 10px;
  color: #e2e8f0;
  font-size: 0.9rem;
  text-align: center;
}

.lightbox-close {
  position: absolute;
  top: -14px;
  right: -14px;
  padding: 7px 13px;
  border-radius: 999px;
  border: none;
  background: #fff;
  color: var(--navy-900);
  font-family: var(--font-sans);
  font-weight: 700;
  font-size: 0.8rem;
  cursor: pointer;
}

@media (prefers-reduced-motion: reduce) {
  .orb, .live-dot, .req-hero-card, .badge-solid, .hero-stagger, .btn-pulse { animation: none; }
  .reveal { opacity: 1; transform: none; transition: none; }
  .step-item { opacity: 1; transform: none; }
}

/* OVERVIEW ANIMATIONS */
.hero-stagger {
  animation: heroRise 0.6s cubic-bezier(0.22, 1, 0.36, 1) var(--st, 0ms) both;
}

@keyframes heroRise {
  from { opacity: 0; transform: translateY(18px); }
  to { opacity: 1; transform: none; }
}

.btn-pulse {
  animation: ctaPulse 3.2s ease-in-out infinite;
}

@keyframes ctaPulse {
  0%, 100% { box-shadow: 0 8px 20px rgba(19, 44, 94, 0.22); }
  50% { box-shadow: 0 12px 28px rgba(51, 102, 204, 0.42); }
}

.btn-primary:hover .btn-arrow {
  transform: translateX(4px);
}

.btn-arrow {
  transition: transform 0.2s ease;
}

.hero-live-pill {
  position: absolute;
  top: 14px;
  left: 14px;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 5px 12px;
  border-radius: 999px;
  background: rgba(7, 18, 43, 0.82);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(147, 197, 253, 0.35);
  color: #ffffff;
  font-family: var(--font-mono);
  font-size: 0.74rem;
  font-weight: 700;
}

.journey-section {
  padding-bottom: 32px;
}

.metric-animated {
  border-top: 3px solid var(--navy-800);
}

.rubric-animated {
  transition: transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease;
}

.rubric-animated:hover {
  transform: translateY(-4px);
  border-color: var(--navy-700);
}

/* FOOTER */
.site-footer {
  border-top: 1px solid var(--border-subtle);
  background: var(--bg-subtle);
  padding: 24px 0 32px;
}

.footer-inner {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 12px;
  font-size: 0.84rem;
  color: var(--text-muted);
}
</style>
