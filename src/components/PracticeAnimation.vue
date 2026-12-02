<script setup>
defineProps({
  id: { type: String, required: true }
});
</script>

<template>
  <div class="pa-wrap">
    <svg
      class="pa-svg"
      viewBox="0 0 760 250"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      :aria-label="`Ví dụ minh họa động cho thực hành ${id}`"
    >
      <defs>
        <pattern id="paGrid" width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.1" fill="#132c5e" opacity="0.1" />
        </pattern>
        <linearGradient id="paNavy" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#1d4082" />
          <stop offset="1" stop-color="#0c1d44" />
        </linearGradient>
      </defs>

      <rect width="760" height="250" rx="14" fill="#ffffff" stroke="#132c5e" stroke-opacity="0.14" />
      <rect width="760" height="250" rx="14" fill="url(#paGrid)" />

      <!-- ==================== Y1: Smoke Test Setup ==================== -->
      <g v-if="id === 'Y1'">
        <g class="step a1">
          <rect x="24" y="34" width="196" height="182" rx="12" fill="#07122b" />
          <text x="40" y="62" font-family="JetBrains Mono, monospace" font-size="11" fill="#93c5fd">1. Terminal</text>
          <text x="40" y="92" font-family="JetBrains Mono, monospace" font-size="11" fill="#e2e8f0">$ dotnet new nunit</text>
          <text x="40" y="116" font-family="JetBrains Mono, monospace" font-size="11" fill="#e2e8f0">$ dotnet add package</text>
          <text x="48" y="134" font-family="JetBrains Mono, monospace" font-size="11" fill="#93c5fd">Selenium.WebDriver</text>
          <text x="40" y="164" font-family="JetBrains Mono, monospace" font-size="11" fill="#34d399">$ dotnet test</text>
          <rect class="pa-blink" x="40" y="180" width="7" height="13" fill="#e2e8f0" />
        </g>
        <path class="pa-flow" d="M226 125 H264" stroke="#3366cc" stroke-width="3" stroke-dasharray="6 4" fill="none" />
        <g class="step a2">
          <rect x="270" y="34" width="210" height="182" rx="12" fill="#f3f7fe" stroke="#132c5e" stroke-opacity="0.28" />
          <rect x="270" y="34" width="210" height="28" rx="12" fill="#132c5e" />
          <text x="375" y="52" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="#fff">saucedemo.com</text>
          <text x="375" y="108" text-anchor="middle" font-family="Inter, sans-serif" font-size="20" font-weight="800" fill="#0c1d44">Swag Labs</text>
          <rect x="304" y="130" width="142" height="26" rx="8" fill="#ecfdf5" stroke="#a7f3d0" />
          <text x="375" y="147" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" fill="#047857">Title == "Swag Labs"</text>
          <text x="375" y="186" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="#64748b">[TearDown] Driver.Quit()</text>
        </g>
        <path class="pa-flow" d="M486 125 H524" stroke="#10b981" stroke-width="3" stroke-dasharray="6 4" fill="none" />
        <g class="step a3 pa-pop">
          <rect x="530" y="48" width="206" height="154" rx="14" fill="url(#paNavy)" />
          <circle cx="633" cy="98" r="24" fill="#10b981" />
          <path d="M622 98 l8 8 15-17" stroke="#fff" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round" />
          <text x="633" y="148" text-anchor="middle" font-family="Inter, sans-serif" font-size="15" font-weight="800" fill="#fff">1 / 1 Passed ✓</text>
          <text x="633" y="172" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="#bfdbfe">feat: add smoke test</text>
        </g>
      </g>

      <!-- ==================== Y2: Locator 1 of 1 + Cart Badge ==================== -->
      <g v-else-if="id === 'Y2'">
        <g class="step a1">
          <rect x="24" y="34" width="218" height="182" rx="12" fill="#07122b" />
          <text x="40" y="60" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#93c5fd">DevTools · Ctrl/Cmd+F</text>
          <rect x="40" y="76" width="186" height="28" rx="6" fill="#132c5e" />
          <text x="48" y="94" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#fff">[data-test="login-button"]</text>
          <rect x="40" y="116" width="90" height="24" rx="12" fill="#10b981" />
          <text x="85" y="132" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" font-weight="800" fill="#fff">1 of 1 ✓</text>
          <text x="40" y="168" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#94a3b8">username · password</text>
          <text x="40" y="188" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#94a3b8">add-to-cart-backpack</text>
        </g>
        <path class="pa-flow" d="M248 125 H284" stroke="#3366cc" stroke-width="3" stroke-dasharray="6 4" fill="none" />
        <g class="step a2">
          <rect x="290" y="34" width="210" height="182" rx="12" fill="#f3f7fe" stroke="#132c5e" stroke-opacity="0.28" />
          <text x="395" y="64" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#0c1d44">Sauce Labs Backpack</text>
          <rect x="322" y="84" width="146" height="34" rx="8" fill="#132c5e" />
          <text x="395" y="105" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#fff">Click Add to cart</text>
          <rect class="step a3" x="322" y="132" width="146" height="34" rx="8" fill="#fef2f2" stroke="#fecaca" />
          <text class="step a3" x="395" y="153" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#b91c1c">Nút đổi → Remove</text>
          <text x="395" y="194" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#64748b">Không dùng XPath tuyệt đối</text>
        </g>
        <path class="pa-flow" d="M506 125 H544" stroke="#10b981" stroke-width="3" stroke-dasharray="6 4" fill="none" />
        <g class="step a4 pa-pop">
          <rect x="550" y="44" width="186" height="162" rx="14" fill="#ecfdf5" stroke="#a7f3d0" stroke-width="1.5" />
          <circle cx="643" cy="100" r="28" fill="#132c5e" />
          <text x="643" y="109" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="24" font-weight="800" fill="#fff">1</text>
          <text x="643" y="156" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" fill="#047857">shopping-cart-badge</text>
          <text x="643" y="178" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#065f46">Assert == "1" ✓</text>
        </g>
      </g>

      <!-- ==================== Y3: 3x Consecutive Green Runs + Zero Sleep ==================== -->
      <g v-else-if="id === 'Y3'">
        <g class="step a1">
          <rect x="24" y="32" width="210" height="186" rx="12" fill="#07122b" />
          <text x="40" y="60" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#93c5fd">Quét toàn dự án</text>
          <rect x="40" y="78" width="178" height="32" rx="8" fill="#132c5e" />
          <text x="50" y="98" font-family="JetBrains Mono, monospace" font-size="11" fill="#e2e8f0">Find: "Thread.Sleep"</text>
          <rect x="40" y="122" width="178" height="30" rx="8" fill="#064e3b" />
          <text x="129" y="141" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="12" font-weight="800" fill="#34d399">0 kết quả ✓</text>
          <text x="40" y="178" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#94a3b8">PollingInterval: 250ms</text>
          <text x="40" y="198" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#94a3b8">Ignore: StaleElement</text>
        </g>
        <path class="pa-flow" d="M240 125 H274" stroke="#3366cc" stroke-width="3" stroke-dasharray="6 4" fill="none" />
        <g>
          <text x="284" y="48" font-family="JetBrains Mono, monospace" font-size="12" font-weight="800" fill="#0c1d44">[Repeat(3)] · Chạy 3 lần liên tiếp</text>
          <!-- Run 1 -->
          <g class="step a1">
            <rect x="284" y="62" width="268" height="40" rx="10" fill="#ecfdf5" stroke="#a7f3d0" />
            <text x="300" y="87" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" fill="#065f46">Lần 1 · ExplicitWait</text>
            <text x="536" y="87" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="12" font-weight="800" fill="#047857">2.1s ✓</text>
          </g>
          <!-- Run 2 -->
          <g class="step a2">
            <rect x="284" y="112" width="268" height="40" rx="10" fill="#ecfdf5" stroke="#a7f3d0" />
            <text x="300" y="137" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" fill="#065f46">Lần 2 · ExplicitWait</text>
            <text x="536" y="137" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="12" font-weight="800" fill="#047857">1.9s ✓</text>
          </g>
          <!-- Run 3 -->
          <g class="step a3">
            <rect x="284" y="162" width="268" height="40" rx="10" fill="#ecfdf5" stroke="#a7f3d0" />
            <text x="300" y="187" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" fill="#065f46">Lần 3 · ExplicitWait</text>
            <text x="536" y="187" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="12" font-weight="800" fill="#047857">2.0s ✓</text>
          </g>
        </g>
        <g class="step a4 pa-pop">
          <rect x="572" y="54" width="166" height="148" rx="14" fill="url(#paNavy)" />
          <text x="655" y="104" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="30" font-weight="800" fill="#34d399">3 / 3</text>
          <text x="655" y="134" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="700" fill="#fff">XANH Ổn Định</text>
          <text x="655" y="160" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" fill="#bfdbfe">Không Flaky Test</text>
        </g>
      </g>

      <!-- ==================== Y4: POM Single Point of Maintenance ==================== -->
      <g v-else-if="id === 'Y4'">
        <g class="step a1">
          <rect x="24" y="42" width="236" height="166" rx="12" fill="#07122b" />
          <text x="40" y="70" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="700" fill="#93c5fd">Pages/LoginPage.cs</text>
          <text x="40" y="98" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#94a3b8">// UI đổi data-test mới:</text>
          <rect class="pa-pulse" x="36" y="112" width="212" height="32" rx="6" fill="#1d4082" stroke="#93c5fd" />
          <text x="44" y="132" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#fff">_user = By.Id("user-new");</text>
          <text x="40" y="176" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#34d399">Chỉ sửa ĐÚNG 1 dòng!</text>
        </g>
        <g class="pa-flow" stroke="#3366cc" stroke-width="2.5" stroke-dasharray="6 4" fill="none">
          <path d="M266 125 C310 125 310 66 364 66" />
          <path d="M266 125 H364" />
          <path d="M266 125 C310 125 310 184 364 184" />
        </g>
        <g font-family="JetBrains Mono, monospace" font-size="11.5">
          <g class="step a2"><rect x="370" y="44" width="206" height="44" rx="10" fill="#ecfdf5" stroke="#a7f3d0" /><text x="386" y="71" fill="#065f46" font-weight="700">LoginTests.cs · PASS ✓</text></g>
          <g class="step a3"><rect x="370" y="103" width="206" height="44" rx="10" fill="#ecfdf5" stroke="#a7f3d0" /><text x="386" y="130" fill="#065f46" font-weight="700">CartTests.cs · PASS ✓</text></g>
          <g class="step a4"><rect x="370" y="162" width="206" height="44" rx="10" fill="#ecfdf5" stroke="#a7f3d0" /><text x="386" y="189" fill="#065f46" font-weight="700">CheckoutTests.cs · ✓</text></g>
        </g>
        <g class="step a4 pa-pop">
          <rect x="596" y="58" width="142" height="134" rx="14" fill="url(#paNavy)" />
          <text x="667" y="104" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" fill="#bfdbfe">Thư mục Tests/</text>
          <text x="667" y="138" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="22" font-weight="800" fill="#fff">0 By.Id</text>
          <text x="667" y="166" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" fill="#34d399">Chuẩn OOP ✓</text>
        </g>
      </g>

      <!-- ==================== Y5: JSON -> 6 Test Explorer Cases ==================== -->
      <g v-else-if="id === 'Y5'">
        <g class="step a1">
          <rect x="24" y="34" width="200" height="182" rx="12" fill="#07122b" />
          <text x="38" y="60" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" fill="#93c5fd">login_cases.json</text>
          <text x="38" y="86" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#34d399">1. ValidUser</text>
          <text x="38" y="106" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#f87171">2. LockedOut</text>
          <text x="38" y="126" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#fbbf24">3. EmptyUsername</text>
          <text x="38" y="146" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#fbbf24">4. EmptyPassword</text>
          <text x="38" y="166" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#fbbf24">5. BothEmpty</text>
          <text x="38" y="186" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#f87171">6. WrongPassword</text>
        </g>
        <path class="pa-flow" d="M230 125 H268" stroke="#3366cc" stroke-width="3" stroke-dasharray="6 4" fill="none" />
        <g class="step a2">
          <rect x="274" y="54" width="166" height="142" rx="14" fill="url(#paNavy)" />
          <text x="357" y="106" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="12" font-weight="800" fill="#fff">[TestCaseSource]</text>
          <text x="357" y="132" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" fill="#bfdbfe">1 hàm test duy nhất</text>
          <text x="357" y="158" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="#34d399">.SetName(...)</text>
        </g>
        <path class="pa-flow" d="M446 125 H482" stroke="#10b981" stroke-width="3" stroke-dasharray="6 4" fill="none" />
        <g>
          <rect x="488" y="28" width="248" height="194" rx="12" fill="#f3f7fe" stroke="#132c5e" stroke-opacity="0.25" />
          <text x="504" y="52" font-family="Inter, sans-serif" font-size="12" font-weight="800" fill="#0c1d44">Test Explorer (6/6 XANH)</text>
          <g font-family="JetBrains Mono, monospace" font-size="10.5" fill="#047857" font-weight="700">
            <text class="step a2" x="504" y="78">✓ Login_ValidUser</text>
            <text class="step a2" x="504" y="100">✓ Login_LockedOut</text>
            <text class="step a3" x="504" y="122">✓ Login_EmptyUsername</text>
            <text class="step a3" x="504" y="144">✓ Login_EmptyPassword</text>
            <text class="step a4" x="504" y="166">✓ Login_BothEmpty</text>
            <text class="step a4" x="504" y="188">✓ Login_WrongPassword</text>
          </g>
        </g>
      </g>

      <!-- ==================== Y6: Auto-Screenshot on Fail + TRX ==================== -->
      <g v-else-if="id === 'Y6'">
        <g class="step a1">
          <rect x="24" y="42" width="200" height="166" rx="12" fill="#fef2f2" stroke="#fecaca" stroke-width="1.5" />
          <text x="40" y="72" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#b91c1c">1. Giả lập Test Fail</text>
          <text x="40" y="102" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#7f1d1d">Expected: "WrongTitle"</text>
          <text x="40" y="124" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#7f1d1d">Actual:   "Products"</text>
          <rect x="40" y="148" width="166" height="32" rx="8" fill="#ef4444" />
          <text x="123" y="169" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="800" fill="#fff">Status == Failed ✕</text>
        </g>
        <path class="pa-flow" d="M230 125 H268" stroke="#ef4444" stroke-width="3" stroke-dasharray="6 4" fill="none" />
        <g class="step a2">
          <rect x="274" y="42" width="214" height="166" rx="12" fill="url(#paNavy)" />
          <text x="381" y="72" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" fill="#93c5fd">[TearDown] Auto-Capture</text>
          <rect class="pa-flash" x="314" y="90" width="134" height="68" rx="8" fill="#1d4082" stroke="#93c5fd" />
          <circle cx="381" cy="124" r="16" fill="#fff" fill-opacity="0.9" />
          <circle cx="381" cy="124" r="8" fill="#132c5e" />
          <text x="381" y="186" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#34d399">screenshots/Login_Fail.png</text>
        </g>
        <path class="pa-flow" d="M494 125 H530" stroke="#10b981" stroke-width="3" stroke-dasharray="6 4" fill="none" />
        <g class="step a3 pa-pop">
          <rect x="536" y="42" width="200" height="166" rx="12" fill="#ecfdf5" stroke="#a7f3d0" stroke-width="1.5" />
          <text x="636" y="74" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="13" font-weight="800" fill="#065f46">results.trx</text>
          <text x="636" y="106" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" fill="#047857">Đính kèm PNG lỗi</text>
          <text x="636" y="128" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" fill="#047857">AddTestAttachment()</text>
          <rect x="562" y="148" width="148" height="32" rx="16" fill="#10b981" />
          <text x="636" y="169" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="800" fill="#fff">Sửa → XANH 100%</text>
        </g>
      </g>

      <!-- ==================== Y7: R-C-C-O Prompt -> Audit -> Evidence ==================== -->
      <g v-else-if="id === 'Y7'">
        <g class="step a1">
          <rect x="24" y="38" width="188" height="174" rx="12" fill="url(#paNavy)" />
          <text x="118" y="68" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#fff">Prompt R-C-C-O</text>
          <text x="40" y="98" font-family="JetBrains Mono, monospace" font-size="11" fill="#bfdbfe">R: Senior QA .NET 8</text>
          <text x="40" y="122" font-family="JetBrains Mono, monospace" font-size="11" fill="#bfdbfe">C: DOM thật F12</text>
          <text x="40" y="146" font-family="JetBrains Mono, monospace" font-size="11" fill="#fde68a">C: Cấm Thread.Sleep</text>
          <text x="40" y="170" font-family="JetBrains Mono, monospace" font-size="11" fill="#34d399">O: POM + JSON</text>
          <text x="40" y="196" font-family="JetBrains Mono, monospace" font-size="10" fill="#94a3b8">→ Lưu prompt-log.md</text>
        </g>
        <path class="pa-flow" d="M218 125 H254" stroke="#3366cc" stroke-width="3" stroke-dasharray="6 4" fill="none" />
        <g class="step a2">
          <rect x="260" y="38" width="224" height="174" rx="12" fill="#f3f7fe" stroke="#132c5e" stroke-opacity="0.28" />
          <text x="372" y="66" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#0c1d44">Lọc 10 Ca AI Đề Xuất</text>
          <rect x="278" y="82" width="188" height="32" rx="8" fill="#ecfdf5" stroke="#a7f3d0" />
          <text x="292" y="102" font-family="Inter, sans-serif" font-size="11.5" font-weight="700" fill="#047857">GIỮ (5 ca): chuẩn &amp; biên</text>
          <rect x="278" y="122" width="188" height="32" rx="8" fill="#fffbeb" stroke="#fde68a" />
          <text x="292" y="142" font-family="Inter, sans-serif" font-size="11.5" font-weight="700" fill="#b45309">SỬA (2 ca): sai message</text>
          <rect x="278" y="162" width="188" height="32" rx="8" fill="#fef2f2" stroke="#fecaca" />
          <text x="292" y="182" font-family="Inter, sans-serif" font-size="11.5" font-weight="700" fill="#b91c1c">BỎ (3 ca): OAuth, Quên MK</text>
        </g>
        <path class="pa-flow" d="M490 125 H526" stroke="#10b981" stroke-width="3" stroke-dasharray="6 4" fill="none" />
        <g class="step a3 pa-pop">
          <rect x="532" y="38" width="204" height="174" rx="12" fill="#07122b" />
          <text x="548" y="68" font-family="Inter, sans-serif" font-size="12" font-weight="800" fill="#34d399">Bắt lỗi AI thành công</text>
          <text x="548" y="98" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#f87171">- btn-submit-login</text>
          <text x="548" y="120" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#34d399">+ login-button ✓</text>
          <text x="548" y="148" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#f87171">- Thread.Sleep(3000)</text>
          <text x="548" y="170" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#34d399">+ WaitAndClick() ✓</text>
          <text x="548" y="196" font-family="JetBrains Mono, monospace" font-size="10" fill="#93c5fd">docs/ai-audit/</text>
        </g>
      </g>

      <!-- ==================== Y8: Branch -> Conflict -> Merged PR ==================== -->
      <g v-else-if="id === 'Y8'">
        <g class="step a1">
          <rect x="24" y="42" width="204" height="166" rx="12" fill="#f3f7fe" stroke="#132c5e" stroke-opacity="0.28" />
          <text x="40" y="70" font-family="Inter, sans-serif" font-size="12.5" font-weight="800" fill="#0c1d44">1. Tách nhánh mới</text>
          <rect x="40" y="88" width="172" height="30" rx="8" fill="#132c5e" />
          <text x="126" y="107" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="#fff">feat/checkout-flow</text>
          <text x="40" y="144" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#334155">feat: add CheckoutPage</text>
          <text x="40" y="166" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#334155">test: add e2e order</text>
        </g>
        <path class="pa-flow" d="M234 125 H270" stroke="#f59e0b" stroke-width="3" stroke-dasharray="6 4" fill="none" />
        <g class="step a2">
          <rect x="276" y="42" width="212" height="166" rx="12" fill="#fffbeb" stroke="#fde68a" stroke-width="1.5" />
          <text x="292" y="70" font-family="Inter, sans-serif" font-size="12.5" font-weight="800" fill="#b45309">2. Xử lý Conflict</text>
          <text x="292" y="98" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#b91c1c">&lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD (10s)</text>
          <text x="292" y="118" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#b91c1c">&gt;&gt;&gt;&gt;&gt;&gt;&gt; feat (20s)</text>
          <rect x="292" y="136" width="180" height="28" rx="6" fill="#ecfdf5" stroke="#a7f3d0" />
          <text x="382" y="154" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="700" fill="#047857">Giữ 15s · bỏ marker ✓</text>
          <text x="292" y="188" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="700" fill="#065f46">$ dotnet test → PASS</text>
        </g>
        <path class="pa-flow" d="M494 125 H530" stroke="#10b981" stroke-width="3" stroke-dasharray="6 4" fill="none" />
        <g class="step a3 pa-pop">
          <rect x="536" y="42" width="200" height="166" rx="12" fill="url(#paNavy)" />
          <rect x="576" y="70" width="120" height="32" rx="16" fill="#10b981" />
          <text x="636" y="91" text-anchor="middle" font-family="Inter, sans-serif" font-size="12.5" font-weight="800" fill="#fff">PR Merged ✓</text>
          <text x="636" y="134" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11.5" fill="#bfdbfe">feat → main</text>
          <text x="636" y="160" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" fill="#e2e8f0">Lịch sử commit sạch</text>
        </g>
      </g>

      <!-- ==================== Y9: CI Red -> Fix -> CI Green ==================== -->
      <g v-else-if="id === 'Y9'">
        <g class="step a1">
          <rect x="24" y="42" width="208" height="166" rx="12" fill="#fef2f2" stroke="#fecaca" stroke-width="1.5" />
          <circle cx="52" cy="70" r="12" fill="#ef4444" />
          <text x="52" y="75" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#fff">✕</text>
          <text x="74" y="75" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#b91c1c">Push #1: CI ĐỎ</text>
          <text x="40" y="108" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#7f1d1d">Assert cố tình sai</text>
          <text x="40" y="130" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#7f1d1d">Chrome --headless=new</text>
          <rect x="40" y="150" width="176" height="32" rx="8" fill="#ffffff" stroke="#fecaca" />
          <text x="128" y="170" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="700" fill="#b91c1c">Tải artifact PNG lỗi</text>
        </g>
        <path class="pa-flow" d="M238 125 H274" stroke="#3366cc" stroke-width="3" stroke-dasharray="6 4" fill="none" />
        <g class="step a2">
          <rect x="280" y="56" width="198" height="138" rx="12" fill="#07122b" />
          <text x="379" y="88" text-anchor="middle" font-family="Inter, sans-serif" font-size="12.5" font-weight="800" fill="#93c5fd">Phân tích &amp; Sửa</text>
          <text x="296" y="118" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#e2e8f0">1. Đọc stack trace</text>
          <text x="296" y="140" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#e2e8f0">2. Sửa đúng Assert</text>
          <text x="296" y="164" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#34d399">3. git push fix:</text>
        </g>
        <path class="pa-flow" d="M484 125 H522" stroke="#10b981" stroke-width="3" stroke-dasharray="6 4" fill="none" />
        <g class="step a3 pa-pop">
          <rect x="528" y="42" width="208" height="166" rx="12" fill="#ecfdf5" stroke="#a7f3d0" stroke-width="1.5" />
          <circle cx="556" cy="70" r="12" fill="#10b981" />
          <text x="556" y="75" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#fff">✓</text>
          <text x="578" y="75" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#047857">Push #2: CI XANH</text>
          <text x="544" y="108" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#065f46">ubuntu-latest · .NET 8</text>
          <text x="544" y="130" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#065f46">Upload results.trx ✓</text>
          <rect x="544" y="150" width="176" height="32" rx="16" fill="#10b981" />
          <text x="632" y="170" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="800" fill="#fff">CI · PASSING ✓</text>
        </g>
      </g>

      <!-- ==================== Y10: Clone & Run from Empty Folder ==================== -->
      <g v-else>
        <g class="step a1">
          <rect x="24" y="38" width="224" height="174" rx="12" fill="#07122b" />
          <text x="40" y="66" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#93c5fd">Kiểm thử Repo Trống</text>
          <text x="40" y="98" font-family="JetBrains Mono, monospace" font-size="11" fill="#e2e8f0">$ git clone &lt;repo&gt;</text>
          <text x="40" y="124" font-family="JetBrains Mono, monospace" font-size="11" fill="#e2e8f0">$ dotnet restore</text>
          <text x="40" y="150" font-family="JetBrains Mono, monospace" font-size="11" fill="#34d399">$ dotnet test</text>
          <rect x="40" y="168" width="188" height="26" rx="6" fill="#064e3b" />
          <text x="134" y="185" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" font-weight="800" fill="#34d399">Passed! 0 lỗi môi trường</text>
        </g>
        <path class="pa-flow" d="M254 125 H292" stroke="#3366cc" stroke-width="3" stroke-dasharray="6 4" fill="none" />
        <g class="step a2">
          <rect x="298" y="38" width="214" height="174" rx="12" fill="#f3f7fe" stroke="#132c5e" stroke-opacity="0.28" />
          <text x="314" y="66" font-family="JetBrains Mono, monospace" font-size="12" font-weight="800" fill="#0c1d44">README.md (5 mục)</text>
          <rect x="314" y="80" width="98" height="22" rx="11" fill="#10b981" />
          <text x="363" y="95" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="800" fill="#fff">CI · passing</text>
          <text x="314" y="124" font-family="Inter, sans-serif" font-size="11.5" fill="#334155">✓ Kiến trúc POM + Công nghệ</text>
          <text x="314" y="146" font-family="Inter, sans-serif" font-size="11.5" fill="#334155">✓ Hướng dẫn chạy 3 lệnh</text>
          <text x="314" y="168" font-family="Inter, sans-serif" font-size="11.5" fill="#334155">✓ Ảnh Test XANH &amp; AI Audit</text>
          <text x="314" y="190" font-family="Inter, sans-serif" font-size="11.5" fill="#334155">✓ GitHub Profile Pinned</text>
        </g>
        <path class="pa-flow" d="M518 125 H554" stroke="#10b981" stroke-width="3" stroke-dasharray="6 4" fill="none" />
        <g class="step a3 pa-pop">
          <rect x="560" y="48" width="176" height="154" rx="14" fill="url(#paNavy)" />
          <text x="648" y="100" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="28" font-weight="800" fill="#34d399">100%</text>
          <text x="648" y="130" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#fff">Chuẩn Portfolio</text>
          <text x="648" y="156" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" fill="#bfdbfe">Sẵn sàng tuyển dụng</text>
        </g>
      </g>
    </svg>
  </div>
</template>

<style scoped>
.pa-wrap {
  margin-top: 16px;
  border-radius: 14px;
  overflow: hidden;
  box-shadow: 0 8px 22px rgba(12, 29, 68, 0.06);
}

.pa-svg {
  display: block;
  width: 100%;
  height: auto;
}

.step {
  transform-box: fill-box;
  transform-origin: center;
  animation-duration: 7.5s;
  animation-iteration-count: infinite;
  animation-timing-function: ease-out;
}

.a1 { animation-name: paS1; }
.a2 { animation-name: paS2; }
.a3 { animation-name: paS3; }
.a4 { animation-name: paS4; }

@keyframes paS1 { 0%, 3% { opacity: 0.25; transform: translateY(6px); } 12%, 90% { opacity: 1; transform: none; } 100% { opacity: 0.25; } }
@keyframes paS2 { 0%, 16% { opacity: 0.25; transform: translateY(6px); } 26%, 90% { opacity: 1; transform: none; } 100% { opacity: 0.25; } }
@keyframes paS3 { 0%, 32% { opacity: 0.25; transform: translateY(6px); } 42%, 90% { opacity: 1; transform: none; } 100% { opacity: 0.25; } }
@keyframes paS4 { 0%, 48% { opacity: 0.25; transform: translateY(6px); } 58%, 90% { opacity: 1; transform: none; } 100% { opacity: 0.25; } }

.pa-pop.a3 { animation-name: paPop3; }
.pa-pop.a4 { animation-name: paPop4; }

@keyframes paPop3 { 0%, 32% { opacity: 0.2; transform: scale(0.92); } 42% { opacity: 1; transform: scale(1.04); } 48%, 90% { opacity: 1; transform: scale(1); } 100% { opacity: 0.2; } }
@keyframes paPop4 { 0%, 48% { opacity: 0.2; transform: scale(0.92); } 58% { opacity: 1; transform: scale(1.04); } 64%, 90% { opacity: 1; transform: scale(1); } 100% { opacity: 0.2; } }

.pa-flow {
  animation: paDash 1.1s linear infinite;
}
@keyframes paDash { to { stroke-dashoffset: -20; } }

.pa-blink { animation: paBlink 0.9s steps(2) infinite; }
@keyframes paBlink { 50% { opacity: 0; } }

.pa-pulse { animation: paPulse 2.2s ease-in-out infinite; }
@keyframes paPulse { 0%, 100% { opacity: 0.85; } 50% { opacity: 1; filter: drop-shadow(0 0 8px rgba(147, 197, 253, 0.7)); } }

.pa-flash { animation: paFlash 3.5s ease-in-out infinite; }
@keyframes paFlash { 0%, 84%, 100% { opacity: 1; } 88% { opacity: 0.35; } 92% { opacity: 1; } }

@media (prefers-reduced-motion: reduce) {
  .step, .pa-flow, .pa-blink, .pa-pulse, .pa-flash { animation: none !important; opacity: 1 !important; transform: none !important; }
}
</style>
