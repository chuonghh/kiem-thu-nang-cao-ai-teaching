<script setup>
defineProps({
  id: { type: String, required: true }
});
</script>

<template>
  <svg
    class="yill"
    viewBox="0 0 800 420"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    :aria-label="`Hình minh họa động cho ${id}`"
  >
    <defs>
      <pattern id="dots" width="24" height="24" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="1.3" fill="#132c5e" opacity="0.12" />
      </pattern>
      <linearGradient id="navyG" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#1d4082" />
        <stop offset="1" stop-color="#0c1d44" />
      </linearGradient>
      <linearGradient id="blueG" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#132c5e" />
        <stop offset="1" stop-color="#3366cc" />
      </linearGradient>
    </defs>
    <rect width="800" height="420" rx="18" fill="#f3f7fe" />
    <rect width="800" height="420" rx="18" fill="url(#dots)" />

    <!-- ============ Y1: Terminal + first green test ============ -->
    <g v-if="id === 'Y1'">
      <rect x="40" y="44" width="430" height="330" rx="14" fill="#07122b" />
      <circle cx="64" cy="68" r="6" fill="#f87171" /><circle cx="84" cy="68" r="6" fill="#fbbf24" /><circle cx="104" cy="68" r="6" fill="#34d399" />
      <g font-family="JetBrains Mono, monospace" font-size="14">
        <text class="s1" x="62" y="112" fill="#93c5fd">$ dotnet new nunit -n SauceDemo.Tests</text>
        <text class="s2" x="62" y="146" fill="#93c5fd">$ dotnet add package Selenium.WebDriver</text>
        <text class="s3" x="62" y="180" fill="#93c5fd">$ dotnet test</text>
        <text class="s4" x="62" y="222" fill="#34d399" font-weight="700">✓ Passed! Failed: 0, Passed: 1</text>
        <text class="s5" x="62" y="262" fill="#cbd5e1">$ git commit -m "feat: add smoke test"</text>
        <rect class="blink" x="62" y="300" width="9" height="16" fill="#e2e8f0" />
      </g>
      <g class="float">
        <rect x="510" y="70" width="250" height="190" rx="12" fill="#fff" stroke="#132c5e" stroke-opacity="0.3" />
        <rect x="510" y="70" width="250" height="30" rx="12" fill="#132c5e" />
        <circle cx="528" cy="85" r="4" fill="#fff" opacity=".8" /><circle cx="542" cy="85" r="4" fill="#fff" opacity=".6" />
        <text x="635" y="160" text-anchor="middle" font-family="Inter, sans-serif" font-size="24" font-weight="800" fill="#0c1d44">Swag Labs</text>
        <rect x="570" y="185" width="130" height="14" rx="7" fill="#e8effc" /><rect x="570" y="209" width="130" height="14" rx="7" fill="#e8effc" />
      </g>
      <g class="s4 pop-in"><circle cx="740" cy="250" r="30" fill="#10b981" /><path d="M726 250l10 10 20-22" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round" /></g>
      <g class="s5"><rect x="520" y="300" width="240" height="44" rx="22" fill="#132c5e" /><text x="640" y="328" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="14" fill="#fff">git · Conventional Commit</text></g>
    </g>

    <!-- ============ Y2: Login + add to cart ============ -->
    <g v-else-if="id === 'Y2'">
      <rect x="40" y="40" width="400" height="340" rx="14" fill="#fff" stroke="#132c5e" stroke-opacity="0.3" />
      <rect x="40" y="40" width="400" height="34" rx="14" fill="#132c5e" />
      <text x="240" y="63" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" fill="#fff" font-weight="700">saucedemo.com</text>
      <text x="64" y="112" font-family="Inter, sans-serif" font-size="12" fill="#64748b">Username</text>
      <rect x="64" y="120" width="352" height="30" rx="8" fill="#f3f7fe" stroke="#cbd5e1" />
      <rect class="bar-grow" x="72" y="130" width="130" height="10" rx="5" fill="#132c5e" />
      <text x="64" y="178" font-family="Inter, sans-serif" font-size="12" fill="#64748b">Password</text>
      <rect x="64" y="186" width="352" height="30" rx="8" fill="#f3f7fe" stroke="#cbd5e1" />
      <g class="s2" fill="#132c5e"><circle cx="82" cy="201" r="4" /><circle cx="98" cy="201" r="4" /><circle cx="114" cy="201" r="4" /><circle cx="130" cy="201" r="4" /><circle cx="146" cy="201" r="4" /></g>
      <rect class="s3" x="64" y="236" width="352" height="36" rx="10" fill="#132c5e" /><text class="s3" x="240" y="259" text-anchor="middle" font-family="Inter, sans-serif" font-size="14" font-weight="700" fill="#fff">Login</text>
      <g class="s4"><rect x="64" y="296" width="150" height="60" rx="10" fill="#e8effc" /><text x="139" y="332" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" fill="#0c1d44" font-weight="700">Backpack · Add</text></g>
      <g class="s5 pop-in"><circle cx="400" cy="326" r="26" fill="#fff" stroke="#132c5e" stroke-width="2" /><path d="M390 322h22l-3 14h-16z" fill="#132c5e" /><circle cx="414" cy="308" r="11" fill="#ef4444" /><text x="414" y="313" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="13" font-weight="800" fill="#fff">1</text></g>
      <path class="cursor" d="M0 0l0 18 5-5 4 9 3-1-4-9 7 0z" fill="#0c1d44" stroke="#fff" />
      <rect x="480" y="60" width="290" height="190" rx="12" fill="#07122b" />
      <text x="496" y="88" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#93c5fd">DevTools · Elements</text>
      <g font-family="JetBrains Mono, monospace" font-size="12">
        <text class="s1" x="496" y="122" fill="#e2e8f0">[data-test="username"]</text>
        <text class="s2" x="496" y="148" fill="#e2e8f0">[data-test="password"]</text>
        <text class="s3" x="496" y="174" fill="#e2e8f0">[data-test="login-button"]</text>
      </g>
      <g class="s4 pop-in"><rect x="496" y="196" width="100" height="30" rx="15" fill="#10b981" /><text x="546" y="216" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="13" font-weight="800" fill="#fff">1 of 1 ✓</text></g>
      <g class="s5"><rect x="480" y="280" width="290" height="70" rx="12" fill="#fef2f2" stroke="#fecaca" /><text x="625" y="306" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="12" fill="#b91c1c">✕ /html/body/div[2]/div/div[3]/...</text><text x="625" y="330" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" fill="#7f1d1d">XPath tuyệt đối — dễ gãy</text></g>
    </g>

    <!-- ============ Y3: Sleep vs Explicit Wait ============ -->
    <g v-else-if="id === 'Y3'">
      <text x="50" y="70" font-family="Inter, sans-serif" font-size="16" font-weight="800" fill="#0c1d44">Thread.Sleep(5000)</text>
      <rect x="50" y="84" width="700" height="26" rx="13" fill="#e2e8f0" />
      <rect class="bar-grow slow" x="50" y="84" width="700" height="26" rx="13" fill="#ef4444" />
      <text x="750" y="132" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="13" fill="#b91c1c">5.0s — lãng phí</text>
      <text x="50" y="190" font-family="Inter, sans-serif" font-size="16" font-weight="800" fill="#0c1d44">WebDriverWait (Explicit)</text>
      <rect x="50" y="204" width="700" height="26" rx="13" fill="#e2e8f0" />
      <rect class="bar-grow fast" x="50" y="204" width="90" height="26" rx="13" fill="#10b981" />
      <text x="750" y="252" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="13" fill="#047857">0.4s — chạy tiếp ngay</text>
      <g transform="translate(120 330)">
        <circle r="48" fill="#fff" stroke="#132c5e" stroke-width="4" />
        <line class="hand" x1="0" y1="0" x2="0" y2="-34" stroke="#132c5e" stroke-width="4" stroke-linecap="round" />
        <circle r="5" fill="#132c5e" />
      </g>
      <g font-family="JetBrains Mono, monospace" font-size="13" fill="#132c5e">
        <text x="200" y="320">polling mỗi 250ms</text>
        <g><circle class="dot d1" cx="205" cy="344" r="7" fill="#3366cc" /><circle class="dot d2" cx="235" cy="344" r="7" fill="#3366cc" /><circle class="dot d3" cx="265" cy="344" r="7" fill="#3366cc" /><circle class="dot d4" cx="295" cy="344" r="7" fill="#3366cc" /></g>
      </g>
      <g class="s4 pop-in"><rect x="500" y="300" width="250" height="72" rx="14" fill="#132c5e" /><text x="625" y="332" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" fill="#bfdbfe">Tiết kiệm mỗi bước</text><text x="625" y="360" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="24" font-weight="800" fill="#fff">−4.6s</text></g>
    </g>

    <!-- ============ Y4: POM layers ============ -->
    <g v-else-if="id === 'Y4'">
      <g font-family="Inter, sans-serif" font-weight="700">
        <g class="slide s1"><rect x="60" y="40" width="440" height="66" rx="14" fill="#fff" stroke="#132c5e" stroke-opacity=".35" /><text x="84" y="72" font-size="15" fill="#0c1d44">Tầng 4 · Tests</text><text x="84" y="94" font-size="12" fill="#3366cc" font-family="JetBrains Mono, monospace">LoginTests.cs  (chỉ kịch bản)</text></g>
        <g class="slide s2"><rect x="60" y="120" width="440" height="66" rx="14" fill="url(#blueG)" /><text x="84" y="152" font-size="15" fill="#fff">Tầng 3 · Page Objects</text><text x="84" y="174" font-size="12" fill="#bfdbfe" font-family="JetBrains Mono, monospace">private readonly By _loginBtn</text></g>
        <g class="slide s3"><rect x="60" y="200" width="440" height="66" rx="14" fill="#fff" stroke="#132c5e" stroke-opacity=".35" /><text x="84" y="232" font-size="15" fill="#0c1d44">Tầng 2 · BasePage</text><text x="84" y="254" font-size="12" fill="#3366cc" font-family="JetBrains Mono, monospace">WaitAndClick · WaitVisible</text></g>
        <g class="slide s4"><rect x="60" y="280" width="440" height="66" rx="14" fill="#fff" stroke="#132c5e" stroke-opacity=".35" /><text x="84" y="312" font-size="15" fill="#0c1d44">Tầng 1 · Infrastructure</text><text x="84" y="334" font-size="12" fill="#3366cc" font-family="JetBrains Mono, monospace">BaseTest · appsettings.json</text></g>
      </g>
      <g class="pulse-line"><path d="M520 73 H560 V153 H520" fill="none" stroke="#3366cc" stroke-width="3" stroke-dasharray="6 6" /><path d="M520 153 H560 V233 H520" fill="none" stroke="#3366cc" stroke-width="3" stroke-dasharray="6 6" /><path d="M520 233 H560 V313 H520" fill="none" stroke="#3366cc" stroke-width="3" stroke-dasharray="6 6" /></g>
      <g class="s5 pop-in"><rect x="590" y="110" width="180" height="120" rx="16" fill="#132c5e" /><text x="680" y="150" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" fill="#bfdbfe">Đổi UI locator</text><text x="680" y="186" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="30" font-weight="800" fill="#fff">1 dòng</text><text x="680" y="212" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" fill="#bfdbfe">20 test tự chạy lại</text></g>
    </g>

    <!-- ============ Y5: JSON data-driven ============ -->
    <g v-else-if="id === 'Y5'">
      <g class="float"><rect x="40" y="60" width="200" height="190" rx="12" fill="#07122b" /><text x="56" y="86" font-family="JetBrains Mono, monospace" font-size="12" fill="#93c5fd">login_cases.json</text>
        <g font-family="JetBrains Mono, monospace" font-size="12" fill="#e2e8f0"><text x="56" y="112">[ {"{"} "standard_user" {"}"},</text><text x="56" y="134">  {"{"} "locked_out_user" {"}"},</text><text x="56" y="156">  {"{"} "empty_username" {"}"},</text><text x="56" y="178">  {"{"} "empty_password" {"}"},</text><text x="56" y="200">  {"{"} "wrong_password" {"}"},</text><text x="56" y="222">  {"{"} "special_chars" {"}"} ]</text></g></g>
      <g class="spin" transform="translate(120 330)"><circle r="30" fill="#e8effc" stroke="#132c5e" stroke-width="3" /><circle r="10" fill="#132c5e" /><g fill="#132c5e"><rect x="-4" y="-40" width="8" height="12" rx="2" /><rect x="-4" y="28" width="8" height="12" rx="2" /><rect x="-40" y="-4" width="12" height="8" rx="2" /><rect x="28" y="-4" width="12" height="8" rx="2" /></g></g>
      <text x="170" y="336" font-family="JetBrains Mono, monospace" font-size="12" fill="#132c5e">appsettings.json</text>
      <g class="flow"><path d="M250 155 H380" stroke="#3366cc" stroke-width="3" stroke-dasharray="8 6" fill="none" /><path d="M380 145l14 10-14 10z" fill="#3366cc" /></g>
      <rect x="400" y="60" width="150" height="190" rx="14" fill="url(#navyG)" /><text x="475" y="150" text-anchor="middle" font-family="Inter, sans-serif" font-size="14" font-weight="700" fill="#fff">[TestCaseSource]</text><text x="475" y="174" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" fill="#bfdbfe">1 hàm Test</text>
      <g class="flow"><path d="M560 155 H600" stroke="#3366cc" stroke-width="3" stroke-dasharray="8 6" fill="none" /></g>
      <g font-family="JetBrains Mono, monospace" font-size="12" fill="#064e3b">
        <g class="s1"><rect x="610" y="50" width="160" height="30" rx="15" fill="#d1fae5" /><text x="690" y="70" text-anchor="middle">✓ Login_Valid</text></g>
        <g class="s2"><rect x="610" y="90" width="160" height="30" rx="15" fill="#d1fae5" /><text x="690" y="110" text-anchor="middle">✓ Login_LockedOut</text></g>
        <g class="s3"><rect x="610" y="130" width="160" height="30" rx="15" fill="#d1fae5" /><text x="690" y="150" text-anchor="middle">✓ Login_EmptyUser</text></g>
        <g class="s4"><rect x="610" y="170" width="160" height="30" rx="15" fill="#d1fae5" /><text x="690" y="190" text-anchor="middle">✓ Login_EmptyPass</text></g>
        <g class="s5"><rect x="610" y="210" width="160" height="30" rx="15" fill="#d1fae5" /><text x="690" y="230" text-anchor="middle">✓ Login_WrongPass</text></g>
        <g class="s6"><rect x="610" y="250" width="160" height="30" rx="15" fill="#d1fae5" /><text x="690" y="270" text-anchor="middle">✓ Login_Special</text></g>
      </g>
      <g class="s6 pop-in"><rect x="400" y="300" width="370" height="70" rx="14" fill="#132c5e" /><text x="585" y="330" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" fill="#bfdbfe">Thêm 1 dòng JSON</text><text x="585" y="356" text-anchor="middle" font-family="Inter, sans-serif" font-size="16" font-weight="800" fill="#fff">= thêm 1 test case mới</text></g>
    </g>

    <!-- ============ Y6: Parallel ============ -->
    <g v-else-if="id === 'Y6'">
      <text x="50" y="52" font-family="Inter, sans-serif" font-size="15" font-weight="800" fill="#0c1d44">Tuần tự · 1 Thread</text>
      <rect x="50" y="62" width="700" height="22" rx="11" fill="#e2e8f0" /><rect class="bar-grow slow" x="50" y="62" width="700" height="22" rx="11" fill="#94a3b8" />
      <text x="50" y="128" font-family="Inter, sans-serif" font-size="15" font-weight="800" fill="#0c1d44">Song song · ParallelScope.Fixtures</text>
      <g font-family="JetBrains Mono, monospace" font-size="12" fill="#132c5e">
        <text x="50" y="158">Thread-1 LoginTests</text><rect x="230" y="145" width="520" height="18" rx="9" fill="#e8effc" /><rect class="bar-grow b1" x="230" y="145" width="520" height="18" rx="9" fill="url(#blueG)" />
        <text x="50" y="192">Thread-2 CartTests</text><rect x="230" y="179" width="520" height="18" rx="9" fill="#e8effc" /><rect class="bar-grow b2" x="230" y="179" width="520" height="18" rx="9" fill="url(#blueG)" />
        <text x="50" y="226">Thread-3 CheckoutTests</text><rect x="230" y="213" width="520" height="18" rx="9" fill="#e8effc" /><rect class="bar-grow b3" x="230" y="213" width="520" height="18" rx="9" fill="url(#blueG)" />
      </g>
      <g class="s4 pop-in"><rect x="50" y="270" width="210" height="100" rx="14" fill="#132c5e" /><text x="155" y="304" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" fill="#bfdbfe">Nhanh hơn</text><text x="155" y="344" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="32" font-weight="800" fill="#fff">2.6x</text></g>
      <g class="s5"><rect x="290" y="270" width="210" height="100" rx="14" fill="#fff" stroke="#132c5e" stroke-opacity=".3" /><rect x="310" y="290" width="70" height="52" rx="6" fill="#e8effc" /><path d="M316 336l20-18 14 10 22-22 8 6v24z" fill="#3366cc" /><text x="395" y="312" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#0c1d44">Auto-screenshot</text><text x="395" y="332" font-family="Inter, sans-serif" font-size="11" fill="#64748b">khi test Fail</text></g>
      <g class="s6"><rect x="530" y="270" width="220" height="100" rx="14" fill="#fff" stroke="#132c5e" stroke-opacity=".3" /><text x="640" y="304" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="14" font-weight="800" fill="#132c5e">results.trx</text><rect x="560" y="320" width="160" height="10" rx="5" fill="#10b981" /><text x="640" y="352" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" fill="#047857">17 passed · 0 failed</text></g>
    </g>

    <!-- ============ Y7: AI audit ============ -->
    <g v-else-if="id === 'Y7'">
      <g class="pulse" transform="translate(110 150)"><rect x="-60" y="-60" width="120" height="120" rx="22" fill="url(#navyG)" /><text y="10" text-anchor="middle" font-family="Inter, sans-serif" font-size="34" font-weight="800" fill="#fff">AI</text><g stroke="#3366cc" stroke-width="3"><path d="M-60 -25h-22M-60 25h-22M60 -25h22M60 25h22M-25 -60v-22M25 -60v-22M-25 60v22M25 60v22" /></g></g>
      <g class="flow"><path d="M200 150 H300" stroke="#3366cc" stroke-width="3" stroke-dasharray="8 6" fill="none" /></g>
      <g transform="translate(330 70)"><path d="M70 0l70 24v70c0 50-34 84-70 100-36-16-70-50-70-100V24z" fill="#e8effc" stroke="#132c5e" stroke-width="3" />
        <g class="scan"><circle cx="70" cy="96" r="34" fill="#fff" fill-opacity=".6" stroke="#132c5e" stroke-width="5" /><line x1="95" y1="121" x2="124" y2="150" stroke="#132c5e" stroke-width="7" stroke-linecap="round" /></g></g>
      <g font-family="JetBrains Mono, monospace" font-size="13">
        <g class="s1"><rect x="520" y="46" width="250" height="38" rx="10" fill="#fef2f2" stroke="#fecaca" /><text x="536" y="70" fill="#b91c1c">✕ By.Id("btn-submit-login")</text></g>
        <g class="s2"><rect x="520" y="94" width="250" height="38" rx="10" fill="#fef2f2" stroke="#fecaca" /><text x="536" y="118" fill="#b91c1c">✕ Thread.Sleep(3000)</text></g>
        <g class="s3"><rect x="520" y="142" width="250" height="38" rx="10" fill="#fef2f2" stroke="#fecaca" /><text x="536" y="166" fill="#b91c1c">✕ id="welcome-msg"</text></g>
        <g class="s4"><rect x="520" y="190" width="250" height="38" rx="10" fill="#ecfdf5" stroke="#a7f3d0" /><text x="536" y="214" fill="#047857">✓ By.Id("login-button")</text></g>
      </g>
      <g font-family="Inter, sans-serif" font-size="13" font-weight="700">
        <g class="s5"><rect x="40" y="300" width="220" height="70" rx="12" fill="#ecfdf5" stroke="#a7f3d0" /><text x="150" y="342" text-anchor="middle" fill="#047857" font-size="18">GIỮ</text></g>
        <g class="s5"><rect x="290" y="300" width="220" height="70" rx="12" fill="#fffbeb" stroke="#fde68a" /><text x="400" y="342" text-anchor="middle" fill="#b45309" font-size="18">SỬA</text></g>
        <g class="s6"><rect x="540" y="300" width="220" height="70" rx="12" fill="#fef2f2" stroke="#fecaca" /><text x="650" y="342" text-anchor="middle" fill="#b91c1c" font-size="18">BỎ (≥ 3 ca)</text></g>
      </g>
    </g>

    <!-- ============ Y8: Git branch + PR ============ -->
    <g v-else-if="id === 'Y8'">
      <path d="M60 130 H740" stroke="#132c5e" stroke-width="6" stroke-linecap="round" />
      <path class="draw" d="M200 130 C240 130 240 290 300 290 H520 C580 290 580 130 620 130" fill="none" stroke="#3366cc" stroke-width="6" stroke-linecap="round" />
      <g font-family="JetBrains Mono, monospace" font-size="12" fill="#0c1d44">
        <text x="60" y="108">main</text>
        <text x="330" y="322">feat/checkout-flow</text>
      </g>
      <g><circle class="s1" cx="100" cy="130" r="14" fill="#132c5e" /><circle class="s1" cx="200" cy="130" r="14" fill="#132c5e" />
        <circle class="s2" cx="300" cy="290" r="14" fill="#3366cc" /><circle class="s3" cx="410" cy="290" r="14" fill="#3366cc" /><circle class="s4" cx="520" cy="290" r="14" fill="#3366cc" />
        <circle class="s5" cx="620" cy="130" r="18" fill="#10b981" /><circle class="s6" cx="720" cy="130" r="14" fill="#132c5e" /></g>
      <g class="s2" font-family="Inter, sans-serif" font-size="11" fill="#475569"><text x="262" y="262">feat: add page</text></g>
      <g class="s4" font-family="Inter, sans-serif" font-size="11" fill="#475569"><text x="482" y="262">fix: conflict</text></g>
      <g class="s4 pop-in"><rect x="410" y="170" width="150" height="40" rx="10" fill="#fffbeb" stroke="#fde68a" /><text x="485" y="195" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="12" fill="#b45309">&lt;&lt;&lt;&lt; conflict &gt;&gt;&gt;&gt;</text></g>
      <g class="s5 pop-in"><rect x="560" y="46" width="170" height="40" rx="20" fill="#132c5e" /><text x="645" y="72" text-anchor="middle" font-family="Inter, sans-serif" font-size="14" font-weight="700" fill="#fff">PR #1 · Merged ✓</text></g>
      <g class="s6"><text x="400" y="390" text-anchor="middle" font-family="Inter, sans-serif" font-size="14" font-weight="700" fill="#132c5e">Conventional Commits · Review · Merge sạch</text></g>
    </g>

    <!-- ============ Y9: CI pipeline red -> green ============ -->
    <g v-else-if="id === 'Y9'">
      <g font-family="Inter, sans-serif" font-size="13" font-weight="700">
        <text x="50" y="62" fill="#b91c1c">Run #1 — Đỏ</text>
        <g class="s1"><rect x="50" y="76" width="150" height="56" rx="12" fill="#e8effc" stroke="#132c5e" stroke-opacity=".3" /><text x="125" y="110" text-anchor="middle" fill="#0c1d44">Checkout ✓</text></g>
        <g class="s2"><rect x="230" y="76" width="150" height="56" rx="12" fill="#e8effc" stroke="#132c5e" stroke-opacity=".3" /><text x="305" y="110" text-anchor="middle" fill="#0c1d44">Build ✓</text></g>
        <g class="s3"><rect x="410" y="76" width="150" height="56" rx="12" fill="#fef2f2" stroke="#ef4444" stroke-width="2" /><text x="485" y="110" text-anchor="middle" fill="#b91c1c">Test ✕</text></g>
        <g class="s3 pop-in"><circle cx="640" cy="104" r="30" fill="#ef4444" /><path d="M628 92l24 24M652 92l-24 24" stroke="#fff" stroke-width="6" stroke-linecap="round" /></g>
        <text x="50" y="206" fill="#047857">Run #2 — Xanh (sau khi sửa)</text>
        <g class="s4"><rect x="50" y="220" width="150" height="56" rx="12" fill="#ecfdf5" stroke="#10b981" /><text x="125" y="254" text-anchor="middle" fill="#047857">Checkout ✓</text></g>
        <g class="s4"><rect x="230" y="220" width="150" height="56" rx="12" fill="#ecfdf5" stroke="#10b981" /><text x="305" y="254" text-anchor="middle" fill="#047857">Build ✓</text></g>
        <g class="s5"><rect x="410" y="220" width="150" height="56" rx="12" fill="#ecfdf5" stroke="#10b981" /><text x="485" y="254" text-anchor="middle" fill="#047857">Test ✓</text></g>
        <g class="s5 pop-in"><circle cx="640" cy="248" r="30" fill="#10b981" /><path d="M626 248l10 10 20-22" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round" /></g>
      </g>
      <g class="flow"><path d="M205 104H225M385 104H405M205 248H225M385 248H405" stroke="#3366cc" stroke-width="3" stroke-dasharray="5 4" /></g>
      <g class="s6 pop-in"><rect x="50" y="318" width="700" height="56" rx="14" fill="#132c5e" /><text x="400" y="352" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="14" fill="#fff">ubuntu-latest · Chrome --headless=new · upload-artifact (.trx + screenshots)</text></g>
    </g>

    <!-- ============ Y10: README + portfolio ============ -->
    <g v-else>
      <rect x="40" y="40" width="440" height="340" rx="14" fill="#fff" stroke="#132c5e" stroke-opacity=".3" />
      <rect x="40" y="40" width="440" height="36" rx="14" fill="#132c5e" /><text x="62" y="64" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#fff">README.md</text>
      <text x="62" y="108" font-family="Inter, sans-serif" font-size="18" font-weight="800" fill="#0c1d44">SauceDemo Automation Framework</text>
      <g class="s1 pop-in"><rect x="62" y="122" width="120" height="24" rx="12" fill="#10b981" /><text x="122" y="139" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="12" font-weight="800" fill="#fff">CI · passing</text></g>
      <g class="s1"><rect x="192" y="122" width="90" height="24" rx="12" fill="#132c5e" /><text x="237" y="139" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="12" fill="#fff">.NET 8</text></g>
      <rect x="62" y="166" width="396" height="130" rx="10" fill="#07122b" />
      <g font-family="JetBrains Mono, monospace" font-size="13">
        <text class="s2" x="78" y="196" fill="#93c5fd">git clone https://github.com/you/repo</text>
        <text class="s3" x="78" y="226" fill="#93c5fd">dotnet restore</text>
        <text class="s4" x="78" y="256" fill="#93c5fd">dotnet test</text>
        <text class="s5" x="78" y="282" fill="#34d399" font-weight="700">✓ Passed — chạy được từ repo trống</text>
      </g>
      <g class="s6"><rect x="62" y="312" width="396" height="48" rx="10" fill="#e8effc" /><text x="260" y="342" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="700" fill="#0c1d44">Kiến trúc POM · Ảnh Test XANH · Bảng thẩm định AI</text></g>
      <g class="float"><circle cx="640" cy="130" r="52" fill="#132c5e" /><text x="640" y="142" text-anchor="middle" font-family="Inter, sans-serif" font-size="36" font-weight="800" fill="#fff">QA</text></g>
      <g class="spin-slow" transform="translate(720 70)"><path d="M0 -22l6.5 14 15 2-11 10 3 15-13.5-8-13.5 8 3-15-11-10 15-2z" fill="#fbbf24" /></g>
      <g class="s3 pop-in"><rect x="540" y="214" width="200" height="40" rx="20" fill="#e8effc" stroke="#132c5e" stroke-opacity=".3" /><text x="640" y="239" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="700" fill="#0c1d44">📌 Pinned on GitHub</text></g>
      <g class="s4 pop-in" font-family="JetBrains Mono, monospace" font-size="12" fill="#132c5e"><rect x="540" y="270" width="90" height="26" rx="13" fill="#fff" stroke="#132c5e" stroke-opacity=".3" /><text x="585" y="288" text-anchor="middle">selenium</text><rect x="640" y="270" width="80" height="26" rx="13" fill="#fff" stroke="#132c5e" stroke-opacity=".3" /><text x="680" y="288" text-anchor="middle">nunit</text></g>
      <g class="rocket"><path d="M690 380c10-26 24-40 30-70 12 12 22 38 14 70z" fill="#3366cc" /><circle cx="711" cy="338" r="7" fill="#fff" /></g>
    </g>
  </svg>
</template>

<style scoped>
.yill {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 18px;
}

/* Sequential reveal (shared 9s loop) */
.s1, .s2, .s3, .s4, .s5, .s6 {
  opacity: 0;
  animation-duration: 9s;
  animation-iteration-count: infinite;
  animation-timing-function: ease-out;
  transform-box: fill-box;
  transform-origin: center;
}
.s1 { animation-name: seq1; }
.s2 { animation-name: seq2; }
.s3 { animation-name: seq3; }
.s4 { animation-name: seq4; }
.s5 { animation-name: seq5; }
.s6 { animation-name: seq6; }

@keyframes seq1 { 0%, 4% { opacity: 0; transform: translateY(8px); } 10%, 92% { opacity: 1; transform: none; } 100% { opacity: 0; } }
@keyframes seq2 { 0%, 16% { opacity: 0; transform: translateY(8px); } 22%, 92% { opacity: 1; transform: none; } 100% { opacity: 0; } }
@keyframes seq3 { 0%, 28% { opacity: 0; transform: translateY(8px); } 34%, 92% { opacity: 1; transform: none; } 100% { opacity: 0; } }
@keyframes seq4 { 0%, 40% { opacity: 0; transform: translateY(8px); } 46%, 92% { opacity: 1; transform: none; } 100% { opacity: 0; } }
@keyframes seq5 { 0%, 52% { opacity: 0; transform: translateY(8px); } 58%, 92% { opacity: 1; transform: none; } 100% { opacity: 0; } }
@keyframes seq6 { 0%, 64% { opacity: 0; transform: translateY(8px); } 70%, 92% { opacity: 1; transform: none; } 100% { opacity: 0; } }

/* pop variant overrides transform with scale bounce */
.pop-in.s1 { animation-name: pop1; } .pop-in.s2 { animation-name: pop2; } .pop-in.s3 { animation-name: pop3; }
.pop-in.s4 { animation-name: pop4; } .pop-in.s5 { animation-name: pop5; } .pop-in.s6 { animation-name: pop6; }
@keyframes pop1 { 0%, 4% { opacity: 0; transform: scale(.4); } 10% { opacity: 1; transform: scale(1.12); } 14%, 92% { opacity: 1; transform: scale(1); } 100% { opacity: 0; } }
@keyframes pop2 { 0%, 16% { opacity: 0; transform: scale(.4); } 22% { opacity: 1; transform: scale(1.12); } 26%, 92% { opacity: 1; transform: scale(1); } 100% { opacity: 0; } }
@keyframes pop3 { 0%, 28% { opacity: 0; transform: scale(.4); } 34% { opacity: 1; transform: scale(1.12); } 38%, 92% { opacity: 1; transform: scale(1); } 100% { opacity: 0; } }
@keyframes pop4 { 0%, 40% { opacity: 0; transform: scale(.4); } 46% { opacity: 1; transform: scale(1.12); } 50%, 92% { opacity: 1; transform: scale(1); } 100% { opacity: 0; } }
@keyframes pop5 { 0%, 52% { opacity: 0; transform: scale(.4); } 58% { opacity: 1; transform: scale(1.12); } 62%, 92% { opacity: 1; transform: scale(1); } 100% { opacity: 0; } }
@keyframes pop6 { 0%, 64% { opacity: 0; transform: scale(.4); } 70% { opacity: 1; transform: scale(1.12); } 74%, 92% { opacity: 1; transform: scale(1); } 100% { opacity: 0; } }

/* Slide-in layers (Y4) */
.slide.s1 { animation-name: sl1; } .slide.s2 { animation-name: sl2; } .slide.s3 { animation-name: sl3; } .slide.s4 { animation-name: sl4; }
@keyframes sl1 { 0%, 4% { opacity: 0; transform: translateX(-60px); } 12%, 92% { opacity: 1; transform: none; } 100% { opacity: 0; } }
@keyframes sl2 { 0%, 14% { opacity: 0; transform: translateX(-60px); } 22%, 92% { opacity: 1; transform: none; } 100% { opacity: 0; } }
@keyframes sl3 { 0%, 24% { opacity: 0; transform: translateX(-60px); } 32%, 92% { opacity: 1; transform: none; } 100% { opacity: 0; } }
@keyframes sl4 { 0%, 34% { opacity: 0; transform: translateX(-60px); } 42%, 92% { opacity: 1; transform: none; } 100% { opacity: 0; } }

/* Growing bars */
.bar-grow {
  transform-box: fill-box;
  transform-origin: left center;
  animation: grow 9s ease-in-out infinite;
}
.bar-grow.slow { animation-name: growSlow; }
.bar-grow.fast { animation-name: growFast; }
.bar-grow.b1 { animation-name: growB1; }
.bar-grow.b2 { animation-name: growB2; }
.bar-grow.b3 { animation-name: growB3; }
@keyframes grow { 0%, 5% { transform: scaleX(0); } 30%, 92% { transform: scaleX(1); } 100% { transform: scaleX(0); } }
@keyframes growSlow { 0%, 5% { transform: scaleX(0); } 80%, 92% { transform: scaleX(1); } 100% { transform: scaleX(0); } }
@keyframes growFast { 0%, 5% { transform: scaleX(0); } 14%, 92% { transform: scaleX(1); } 100% { transform: scaleX(0); } }
@keyframes growB1 { 0%, 5% { transform: scaleX(0); } 30%, 92% { transform: scaleX(1); } 100% { transform: scaleX(0); } }
@keyframes growB2 { 0%, 5% { transform: scaleX(0); } 26%, 92% { transform: scaleX(1); } 100% { transform: scaleX(0); } }
@keyframes growB3 { 0%, 5% { transform: scaleX(0); } 34%, 92% { transform: scaleX(1); } 100% { transform: scaleX(0); } }

/* Continuous motion */
.float { animation: floaty 4s ease-in-out infinite; }
@keyframes floaty { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }

.pulse { transform-box: fill-box; transform-origin: center; animation: pulsey 2.4s ease-in-out infinite; }
@keyframes pulsey { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.06); } }

.spin { transform-box: fill-box; transform-origin: center; animation: spin 6s linear infinite; }
.spin-slow { transform-box: fill-box; transform-origin: center; animation: spin 8s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }

.hand { animation: spinHand 3s linear infinite; }
@keyframes spinHand { to { transform: rotate(360deg); } }

.dot { transform-box: fill-box; transform-origin: center; animation: dotty 1.2s ease-in-out infinite; }
.d2 { animation-delay: .15s; } .d3 { animation-delay: .3s; } .d4 { animation-delay: .45s; }
@keyframes dotty { 0%, 100% { transform: scale(.6); opacity: .5; } 50% { transform: scale(1.2); opacity: 1; } }

.blink { animation: blink 1s steps(2) infinite; }
@keyframes blink { 50% { opacity: 0; } }

.flow path[stroke-dasharray], .pulse-line path { animation: dashmove 1.2s linear infinite; }
@keyframes dashmove { to { stroke-dashoffset: -28; } }

.draw { stroke-dasharray: 900; animation: drawline 9s ease-in-out infinite; }
@keyframes drawline { 0%, 8% { stroke-dashoffset: 900; } 50%, 92% { stroke-dashoffset: 0; } 100% { stroke-dashoffset: 900; } }

.scan { animation: scanning 4s ease-in-out infinite; }
@keyframes scanning { 0%, 100% { transform: translateX(-30px); } 50% { transform: translateX(34px); } }

.cursor { animation: cursormove 9s ease-in-out infinite; }
@keyframes cursormove {
  0%, 4% { transform: translate(300px, 80px); }
  14% { transform: translate(110px, 138px); }
  26% { transform: translate(110px, 204px); }
  38% { transform: translate(220px, 254px); }
  52% { transform: translate(130px, 330px); }
  64%, 92% { transform: translate(130px, 330px); }
  100% { transform: translate(300px, 80px); }
}

.rocket { animation: rocketfly 3s ease-in-out infinite; }
@keyframes rocketfly { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-14px); } }

@media (prefers-reduced-motion: reduce) {
  * { animation: none !important; }
  .s1, .s2, .s3, .s4, .s5, .s6 { opacity: 1 !important; }
  .bar-grow { transform: none !important; }
}
</style>
