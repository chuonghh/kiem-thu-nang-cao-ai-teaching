// Minh họa trực quan đặt ngay sau từng khối lý thuyết: khóa = `${Yid}-${chỉ số khối}`
// Các loại: flow (quy trình), compare (sai/đúng), tree (cây thư mục), chips (commit), bars (so sánh thanh)

export const theoryVisuals = {
  // ===== Y1 =====
  'Y1-0': [
    { t: 'flow', items: [
      { k: 'NUnit 4', h: 'Test Runner', s: '[TestFixture] · Test Explorer', tone: 'navy' },
      { k: 'Selenium 4', h: 'WebDriver', s: 'Selenium Manager tự tải ChromeDriver', tone: 'navy' },
      { k: 'WaitHelpers', h: 'ExpectedConditions', s: 'Explicit Wait ngắn gọn', tone: 'navy' }
    ] }
  ],
  'Y1-1': [
    { t: 'flow', title: 'Vòng đời mỗi test', items: [
      { k: '1', h: '[SetUp]', s: 'Khởi tạo trình duyệt sạch', tone: 'navy' },
      { k: '2', h: '[Test]', s: 'Chạy kịch bản + Assert', tone: 'green' },
      { k: '3', h: '[TearDown]', s: 'Driver.Quit() & Dispose()', tone: 'amber' },
      { k: '✓', h: 'Không rò rỉ', s: 'Không còn tiến trình Chrome treo', tone: 'green' }
    ] },
    { t: 'tree', title: '.gitignore chuẩn .NET — tạo TRƯỚC commit đầu tiên', rows: [
      { x: 'SauceDemo.Tests/', ind: 0 },
      { x: 'Pages/', ind: 1, tag: 'giữ', tone: 'green' },
      { x: 'Tests/', ind: 1, tag: 'giữ', tone: 'green' },
      { x: 'bin/', ind: 1, tag: 'bỏ', tone: 'red' },
      { x: 'obj/', ind: 1, tag: 'bỏ', tone: 'red' },
      { x: '.vs/', ind: 1, tag: 'bỏ', tone: 'red' },
      { x: 'TestResults/', ind: 1, tag: 'bỏ', tone: 'red' },
      { x: '.gitignore', ind: 1, tag: 'giữ', tone: 'green' }
    ] },
    { t: 'chips', title: 'Quy ước commit (Conventional Commits)', items: [
      { x: 'chore: init nunit selenium project', tone: 'navy' },
      { x: 'feat: add smoke test open saucedemo', tone: 'green' }
    ] }
  ],

  // ===== Y2 =====
  'Y2-0': [
    { t: 'flow', title: 'Thứ tự ưu tiên chọn locator', items: [
      { k: '#1', h: 'data-test', s: '[data-test="login-button"]', tone: 'green' },
      { k: '#2', h: 'Id duy nhất', s: 'By.Id("user-name")', tone: 'green' },
      { k: '#3', h: 'CSS gọn', s: '.inventory_item_name', tone: 'amber' },
      { k: '✕', h: 'XPath tuyệt đối', s: '/html/body/div[2]/...', tone: 'red' }
    ] }
  ],
  'Y2-1': [
    { t: 'flow', items: [
      { k: '1', h: 'Mở DevTools', s: 'F12 → tab Elements', tone: 'navy' },
      { k: '2', h: 'Cmd/Ctrl + F', s: 'Thử selector trực tiếp', tone: 'navy' },
      { k: '3', h: '"1 of 1"', s: 'Chỉ chấp nhận 1 kết quả', tone: 'green' },
      { k: '4', h: 'Assert nghiệp vụ', s: 'Badge giỏ hàng = "1"', tone: 'green' }
    ] }
  ],

  // ===== Y3 =====
  'Y3-0': [
    { t: 'bars', rows: [
      { l: 'Thread.Sleep(5000)', w: 100, v: '5.0s — lãng phí', tone: 'red' },
      { l: 'Explicit Wait', w: 9, v: '0.4s — chạy tiếp ngay', tone: 'green' }
    ] },
    { t: 'compare',
      bad: { h: 'Chờ cứng', lines: ['Mất oan 4.6s mỗi bước', 'Mạng chậm 5.2s → Fail oan', 'Flaky: lúc xanh lúc đỏ'] },
      good: { h: 'WebDriverWait', lines: ['Polling 250–500ms', 'Sẵn sàng là chạy ngay', 'Chỉ lỗi khi quá Timeout'] } }
  ],
  'Y3-1': [
    { t: 'compare',
      bad: { h: 'Implicit Wait', lines: ['Toàn cục cho FindElement', 'Chỉ chờ có trong DOM', 'KHÔNG trộn với Explicit'] },
      good: { h: 'Explicit / Fluent Wait', lines: ['Chờ đúng điều kiện cần', 'ElementToBeClickable…', 'Ignore StaleElementReference'] } }
  ],

  // ===== Y4 =====
  'Y4-0': [
    { t: 'flow', title: 'Kế thừa & đóng gói', items: [
      { k: 'Base', h: 'BasePage', s: 'WaitAndClick · WaitVisible', tone: 'navy' },
      { k: 'Page', h: 'LoginPage', s: 'private readonly By …', tone: 'green' },
      { k: 'Page', h: 'InventoryPage', s: 'AddItemToCart()', tone: 'green' },
      { k: 'Page', h: 'CheckoutPage', s: 'CompleteCheckout()', tone: 'green' }
    ] },
    { t: 'compare',
      bad: { h: 'Trước POM', lines: ['By.Id rải khắp 20 test', 'Đổi UI = sửa 20 chỗ'] },
      good: { h: 'Sau POM', lines: ['Locator nằm trong Page', 'Đổi UI = sửa 1 dòng'] } }
  ],
  'Y4-1': [
    { t: 'flow', items: [
      { k: 'Test', h: 'Kịch bản nghiệp vụ', s: 'loginPage.LoginAs(...)', tone: 'navy' },
      { k: 'Page', h: 'Hành vi + dữ liệu', s: 'Trả Page kế tiếp / giá trị', tone: 'green' },
      { k: 'Test', h: 'Assert ở lớp Test', s: 'Không Assert trong Page', tone: 'amber' }
    ] }
  ],

  // ===== Y5 =====
  'Y5-0': [
    { t: 'flow', items: [
      { k: '{ }', h: 'appsettings.json', s: 'BaseUrl · Headless · Timeout', tone: 'navy' },
      { k: 'ENV', h: 'Biến môi trường', s: 'TestSettings__Headless=true', tone: 'amber' },
      { k: 'Base', h: 'BaseTest', s: 'Đọc config 1 lần, tạo Driver', tone: 'green' }
    ] }
  ],
  'Y5-1': [
    { t: 'chips', title: 'Tối thiểu 6 ca trong login_cases.json', items: [
      { x: 'standard_user → thành công', tone: 'green' },
      { x: 'locked_out_user → bị khóa', tone: 'red' },
      { x: 'bỏ trống username', tone: 'amber' },
      { x: 'bỏ trống password', tone: 'amber' },
      { x: 'bỏ trống cả hai', tone: 'amber' },
      { x: 'sai mật khẩu / ký tự đặc biệt', tone: 'red' }
    ] }
  ],

  // ===== Y6 =====
  'Y6-0': [
    { t: 'bars', rows: [
      { l: 'Thread-1 LoginTests', w: 100, v: '', tone: 'navy' },
      { l: 'Thread-2 CartTests', w: 82, v: '', tone: 'navy' },
      { l: 'Thread-3 CheckoutTests', w: 92, v: '', tone: 'navy' }
    ] },
    { t: 'compare',
      bad: { h: 'static IWebDriver', lines: ['Các luồng tranh 1 cửa sổ', 'Crash ngẫu nhiên'] },
      good: { h: 'Driver cấp instance', lines: ['Mỗi Fixture 1 trình duyệt', 'LevelOfParallelism(3)'] } }
  ],
  'Y6-1': [
    { t: 'flow', items: [
      { k: 'LOG', h: 'Progress.WriteLine', s: 'Kèm Thread ID', tone: 'navy' },
      { k: '.trx', h: 'Báo cáo', s: '--logger "trx;LogFileName=…"', tone: 'navy' },
      { k: 'FAIL', h: '[TearDown]', s: 'Outcome == Failed', tone: 'red' },
      { k: 'PNG', h: 'screenshots/', s: 'Đính kèm vào báo cáo', tone: 'green' }
    ] }
  ],

  // ===== Y7 =====
  'Y7-0': [
    { t: 'flow', title: 'Công thức Prompt R-C-C-O', items: [
      { k: 'R', h: 'Role', s: 'Senior QA .NET 8', tone: 'navy' },
      { k: 'C', h: 'Context', s: 'DOM thật + BasePage', tone: 'navy' },
      { k: 'C', h: 'Constraints', s: 'Cấm Thread.Sleep', tone: 'amber' },
      { k: 'O', h: 'Output', s: 'JSON / POM', tone: 'green' }
    ] },
    { t: 'chips', title: 'Bảng chọn lọc test case do AI sinh', items: [
      { x: 'GIỮ: ca chuẩn & ca biên thực', tone: 'green' },
      { x: 'SỬA: sai thông báo lỗi kỳ vọng', tone: 'amber' },
      { x: 'BỎ: Quên mật khẩu · OAuth · CAPTCHA', tone: 'red' }
    ] }
  ],
  'Y7-1': [
    { t: 'chips', title: 'Checklist thẩm định 6 điểm', items: [
      { x: '1 · Locator thật 100%', tone: 'green' },
      { x: '2 · Zero Thread.Sleep', tone: 'green' },
      { x: '3 · Đúng chuẩn POM', tone: 'green' },
      { x: '4 · Assert đúng nghiệp vụ', tone: 'green' },
      { x: '5 · Tương thích Headless CI', tone: 'green' },
      { x: '6 · Không hardcode nhạy cảm', tone: 'green' }
    ] }
  ],

  // ===== Y8 =====
  'Y8-0': [
    { t: 'flow', items: [
      { k: '1', h: 'Tách nhánh', s: 'feat/checkout-flow', tone: 'navy' },
      { k: '2', h: 'Commit sạch', s: 'feat: / fix: / ci:', tone: 'navy' },
      { k: '3', h: 'Pull Request', s: 'Mô tả + kết quả test', tone: 'amber' },
      { k: '4', h: 'Merge', s: 'CI xanh mới được merge', tone: 'green' }
    ] }
  ],
  'Y8-1': [
    { t: 'compare',
      bad: { h: 'Conflict', lines: ['<<<<<<< HEAD', 'TimeoutSeconds: 10', '=======', 'TimeoutSeconds: 20', '>>>>>>> feat'] },
      good: { h: 'Đã giải quyết', lines: ['TimeoutSeconds: 15', 'Bỏ sạch marker', 'dotnet test XANH', 'Rồi mới commit merge'] } }
  ],

  // ===== Y9 =====
  'Y9-0': [
    { t: 'chips', title: 'Cờ bắt buộc cho Chrome Headless trên ubuntu-latest', items: [
      { x: '--headless=new', tone: 'navy' },
      { x: '--no-sandbox', tone: 'navy' },
      { x: '--disable-dev-shm-usage', tone: 'navy' },
      { x: '--window-size=1920,1080', tone: 'navy' }
    ] },
    { t: 'flow', items: [
      { k: 'YAML', h: 'TestSettings__Headless', s: 'Ghi đè bằng biến môi trường', tone: 'navy' },
      { k: 'always', h: 'upload-artifact', s: '.trx + screenshots/*.png', tone: 'green' }
    ] }
  ],
  'Y9-1': [
    { t: 'flow', items: [
      { k: '1', h: 'CI ĐỎ', s: 'Cố tình Assert sai → push', tone: 'red' },
      { k: '2', h: 'Phân tích', s: 'Đọc stack trace, xem ảnh lỗi', tone: 'amber' },
      { k: '3', h: 'Sửa', s: 'fix: sửa Assert → push', tone: 'navy' },
      { k: '4', h: 'CI XANH', s: 'Gắn badge vào README', tone: 'green' }
    ] }
  ],

  // ===== Y10 =====
  'Y10-0': [
    { t: 'tree', title: 'Cấu trúc README.md chuẩn mực', rows: [
      { x: 'README.md', ind: 0 },
      { x: 'Badge CI passing + .NET 8 · NUnit · Selenium', ind: 1, tag: '1', tone: 'green' },
      { x: 'Kiến trúc POM & cây thư mục', ind: 1, tag: '2', tone: 'green' },
      { x: 'Quick Start: clone → restore → test', ind: 1, tag: '3', tone: 'green' },
      { x: 'Ảnh Test XANH, log CI', ind: 1, tag: '4', tone: 'green' },
      { x: 'Bảng thẩm định AI (Y7)', ind: 1, tag: '5', tone: 'green' }
    ] }
  ],
  'Y10-1': [
    { t: 'flow', items: [
      { k: '1', h: 'Clone repo mới', s: 'Thư mục hoàn toàn trống', tone: 'navy' },
      { k: '2', h: 'dotnet test', s: 'Phải XANH ngay', tone: 'green' },
      { k: '3', h: 'Pin lên Profile', s: 'Topic: selenium · nunit · dotnet', tone: 'amber' }
    ] }
  ]
};
