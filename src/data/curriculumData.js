export const assignmentOverview = {
  title: 'Kiểm Thử Nâng Cao Cùng AI (.NET)',
  subtitle: 'Tài Liệu Giảng Dạy Chuyên Sâu & Dự Án Demo Thực Chiến',
  targetApp: 'https://www.saucedemo.com/',
  weight: '60% điểm môn học',
  corePrinciple: 'Mỗi bước giải quyết vấn đề của bước trước — AI soạn, Người duyệt',
  requirements: [
    { id: 'Y1', lab: 'Bài 1', name: 'Thiết lập môi trường & test đầu tiên', weight: 5, criteria: 'Dự án NUnit + Selenium build & chạy được, có ít nhất 1 test XANH, Git Conventional Commits.' },
    { id: 'Y2', lab: 'Bài 2', name: 'Tự động hóa luồng với Selenium', weight: 8, criteria: 'Luồng đăng nhập + thêm giỏ hàng, dùng locator ổn định (id / data-test), tránh XPath dài.' },
    { id: 'Y3', lab: 'Bài 3', name: 'Xử lý tình huống thực tế & chờ tường minh', weight: 10, criteria: 'Loại bỏ 100% Thread.Sleep bằng WebDriverWait, chứng minh chạy 3 lần liên tiếp xanh.' },
    { id: 'Y4', lab: 'Bài 4', name: 'OOP & Page Object Model (POM)', weight: 12, criteria: 'BasePage + các Page riêng (Login, Inventory, Checkout), locator private, đổi UI chỉ sửa 1 chỗ.' },
    { id: 'Y5', lab: 'Bài 5', name: 'Framework: Cấu hình & Data-Driven', weight: 12, criteria: 'appsettings.json + BaseTest + [TestCaseSource] đọc JSON (>= 6 ca: thường, biên, lỗi).' },
    { id: 'Y6', lab: 'Bài 6', name: 'Test Runner, Báo cáo, Logging & Song song', weight: 10, criteria: 'ParallelScope.Fixtures, log tiến trình, xuất .trx/HTML, chụp ảnh màn hình khi test rớt.' },
    { id: 'Y7', lab: 'Bài 7', name: 'Khai thác AI có kiểm soát (Trọng tâm)', weight: 13, criteria: 'Lưu prompt + bảng chọn lọc GIỮ/BỎ/SỬA (>= 3 ca loại), checklist 6 điểm & bắt ít nhất 1 lần AI sai.' },
    { id: 'Y8', lab: 'Bài 8', name: 'Git nâng cao: Nhánh & Pull Request', weight: 8, criteria: '>= 1 nhánh tính năng + 1 PR thật đã merge, commit sạch, mô phỏng & xử lý conflict.' },
    { id: 'Y9', lab: 'Bài 8', name: 'CI/CD với GitHub Actions', weight: 12, criteria: '.github/workflows/tests.yml chạy Chrome headless, chứng minh CI Đỏ -> Sửa -> CI Xanh.' },
    { id: 'Y10', lab: 'Bài 8', name: 'Đóng gói nghề nghiệp: README & Profile', weight: 10, criteria: 'README đủ mục + badge CI + ảnh minh họa chạy được từ repo trống; GitHub profile chuyên nghiệp.' }
  ],
  gradingScale: [
    { grade: 'A', range: '70% – 100%', summary: '70–90%: Đạt thêm Y8, Y9 · 100%: Đạt thêm Y10. Framework sạch, CI xanh, thẩm định AI rõ ràng.' },
    { grade: 'B', range: '60% – 69%', summary: 'Đạt thêm Y7. Đủ POM + Data-Driven + CI, còn vài lỗi nhỏ về trình bày.' },
    { grade: 'C', range: '50% – 59%', summary: 'Đạt thêm Y6. Chạy được, có POM nhưng thiếu CI hoặc thiếu thẩm định AI.' },
    { grade: 'TRƯỢT', range: '< 50%', summary: 'Chỉ đạt Y1–Y5, hoặc còn Thread.Sleep, không có POM, hoặc repo không chạy được.' }
  ]
};

export const sectionVisuals = {
  aiImpact: {
    image: '/images/ai-impact-workflow.jpg',
    alt: 'Sơ đồ quy trình AI Soạn – Người Duyệt trong kiểm thử tự động .NET',
    caption: 'Quy trình AI Soạn – Người Duyệt: AI sinh nhanh ma trận test & khung code, kỹ sư QA kiểm chứng DOM thật và duyệt trước khi chạy.',
    badge: 'Mô hình phối hợp chuẩn',
    title: 'Luồng Làm Việc 3 Bước: AI Sinh Nhanh → Kỹ Sư Thẩm Định → Chạy Tự Động',
    highlights: [
      'Bước 1 (AI Soạn): Phân tích yêu cầu SauceDemo, đề xuất phân vùng tương đương (EP), giá trị biên (BVA) và sinh bộ khung Page Object + JSON test data.',
      'Bước 2 (Người Duyệt): Mở DevTools (F12) đối chiếu từng locator thật, lọc bỏ ca ảo giác (Hallucination), cấm tuyệt đối Thread.Sleep và siết chặt Assert nghiệp vụ.',
      'Bước 3 (Thực thi & Phản hồi): Chạy dotnet test song song cục bộ và trên GitHub Actions CI để xác nhận 100% ca kiểm thử ổn định.'
    ]
  },
  roadmap: {
    image: '/images/roadmap-y1-y10.jpg',
    alt: 'Lộ trình phát triển kỹ năng Automation Testing từ Y1 đến Y10',
    caption: 'Tiến hóa 4 chặng lớn: Từ kịch bản Selenium cơ bản (Y1–Y3) → Framework POM & Data-Driven (Y4–Y6) → Kiểm soát AI (Y7) → CI/CD & Portfolio (Y8–Y10).',
    badge: 'Tư duy tiến hóa kiến trúc',
    title: 'Mỗi Yêu Cầu Giải Quyết Nỗi Đau Thực Tế Của Bước Trước',
    highlights: [
      'Chặng 1 (Y1–Y3): Chạy được test đầu tiên, nhưng test hay gãy khi mạng chậm → Giải quyết bằng Locator bền vững & Explicit Wait.',
      'Chặng 2 (Y4–Y6): Code lặp lại nhiều nơi, chạy tuần tự chậm → Giải quyết bằng POM, appsettings.json, Data-Driven JSON và chạy song song.',
      'Chặng 3–4 (Y7–Y10): Tăng tốc bằng AI nhưng dễ dính Hallucination → Áp dụng Checklist 6 điểm, Git PR Review và GitHub Actions CI/CD tự động.'
    ]
  }
};

export const aiImpactMetrics = [
  {
    metric: '3.5x – 5x',
    label: 'Tốc độ thiết kế Test Case',
    detail: 'AI phân tích đặc tả & sinh ma trận ca thường, ca biên, ca lỗi (Equivalence Partitioning & Boundary Value) trong vài chục giây thay vì hàng giờ viết tay.'
  },
  {
    metric: '65%',
    label: 'Giảm thời gian viết Boilerplate',
    detail: 'Sinh nhanh khung Page Object, constructor, XML doc, file testdata.json và cấu hình CI YAML để kỹ sư tập trung vào luồng nghiệp vụ phức tạp.'
  },
  {
    metric: '+42%',
    label: 'Độ phủ ca biên & ca âm tính',
    detail: 'AI gợi ý các tình huống dễ bị bỏ sót: chuỗi Unicode dài, ký tự đặc biệt, thao tác double-click, timeout mạng hoặc trạng thái giỏ hàng rỗng.'
  },
  {
    metric: '100%',
    label: 'Quyền kiểm soát thuộc về Kỹ sư',
    detail: 'Nguyên tắc AI Soạn – Người Duyệt: mọi locator phải đối chiếu DOM thật, cấm tuyệt đối Thread.Sleep và Assert hời hợt do AI tự bịa.'
  }
];

export const pomLayers3D = [
  {
    id: 'tests',
    layer: 'Tầng 4 — Test Suites & Data-Driven',
    file: 'Tests/LoginTests.cs · Tests/CheckoutTests.cs',
    role: 'Chỉ mô tả kịch bản nghiệp vụ (Given-When-Then) và Assert kết quả. Tuyệt đối KHÔNG chứa By.Id hay IWebDriver trực tiếp.',
    example: `loginPage.LoginAs(testCase.Username, testCase.Password);\nAssert.That(inventoryPage.IsLoaded(), Is.True);`,
    practicalTip: 'Mỗi hàm test chỉ nên kiểm chứng 1 hành vi nghiệp vụ rõ ràng (AAA: Arrange – Act – Assert) và có thể chạy độc lập ở bất kỳ thứ tự nào.',
    antiPattern: 'Tránh viết Driver.FindElement(...) hoặc gọi nhiều luồng phụ thuộc dữ liệu nhau giữa 2 hàm [Test].'
  },
  {
    id: 'pages',
    layer: 'Tầng 3 — Page Objects (OOP Encapsulation)',
    file: 'Pages/LoginPage.cs · Pages/InventoryPage.cs',
    role: 'Đóng gói toàn bộ locator ở phạm vi private readonly By. Khi UI đổi ID nút bấm, chỉ cần sửa ĐÚNG 1 dòng trong lớp Page tương ứng.',
    example: `private readonly By _loginBtn = By.Id("login-button");\npublic void ClickLogin() => WaitAndClick(_loginBtn);`,
    practicalTip: 'Đặt tên method theo ngôn ngữ nghiệp vụ (AddItemToCart, ProceedToCheckout) thay vì tên thao tác kỹ thuật chung chung (ClickBtn1).',
    antiPattern: 'Tránh đặt Assert.That(...) bên trong lớp Page Object; Page chỉ trả về dữ liệu/trạng thái để lớp Test tự Assert.'
  },
  {
    id: 'basepage',
    layer: 'Tầng 2 — BasePage & Explicit Wait Engine',
    file: 'Pages/BasePage.cs',
    role: 'Cung cấp WebDriverWait (polling 500ms), xử lý ElementToBeClickable / ElementIsVisible. Triệt tiêu hoàn toàn Thread.Sleep.',
    example: `protected IWebElement WaitVisible(By locator)\n  => Wait.Until(ExpectedConditions.ElementIsVisible(locator));`,
    practicalTip: 'Kết hợp IgnoreExceptionTypes(typeof(StaleElementReferenceException)) và gói sẵn WaitAndClick, WaitAndType để mọi Page con kế thừa.',
    antiPattern: 'Tránh trộn ImplicitWait chung với ExplicitWait vì có thể tạo ra độ trễ khó đoán gấp đôi khi phần tử không tồn tại.'
  },
  {
    id: 'infra',
    layer: 'Tầng 1 — Core Infrastructure & Config',
    file: 'BaseTest.cs · appsettings.json · DriverFactory.cs',
    role: 'Đọc cấu hình đa môi trường (Headless, Timeout, BaseUrl), khởi tạo WebDriver an toàn song song, ghi log & chụp screenshot khi Fail.',
    example: `if (TestContext.CurrentContext.Result.Outcome.Status == TestStatus.Failed)\n  CaptureScreenshot(TestContext.CurrentContext.Test.Name);`,
    practicalTip: 'Cho phép biến môi trường (như TestSettings__Headless=true) ghi đè appsettings.json để chạy mượt trên CI/CD mà không phải sửa file config.',
    antiPattern: 'Cấm khai báo public static IWebDriver Driver — sẽ gây xung đột trình duyệt ngay khi bật chạy song song.'
  }
];

export const requirementPages = [
  {
    id: 'Y1',
    lab: 'Bài 1',
    weight: 5,
    title: 'Thiết Lập Môi Trường .NET 8, NUnit & Test Selenium Đầu Tiên',
    tagline: 'Khởi tạo dự án kiểm thử chuẩn công nghiệp, chạy thành công test XANH đầu tiên và chuẩn hóa Git từ ngày đầu.',
    criteria: 'Dự án NUnit + Selenium build & chạy được, có ít nhất 1 test XANH, Git Conventional Commits.',
    image: '/images/hero-qa-engineer.jpg',
    imageCaption: 'Khởi tạo môi trường .NET 8 + NUnit 4 + Selenium WebDriver và chạy kịch bản xác nhận mở trang saucedemo.com.',
    theoryBlocks: [
      {
        heading: '1. Hệ sinh thái gói NuGet cốt lõi (.NET 8)',
        points: [
          'NUnit (v4) & NUnit3TestAdapter: Test Runner giúp thực thi, phân nhóm [TestFixture] và hiển thị kết quả trong Test Explorer / CLI.',
          'Selenium.WebDriver (v4.18+): Tích hợp sẵn Selenium Manager — tự động tải đúng phiên bản ChromeDriver khớp với Chrome trên máy.',
          'DotNetSeleniumExtras.WaitHelpers: Cung cấp ExpectedConditions để viết Explicit Wait ngắn gọn, tường minh.'
        ]
      },
      {
        heading: '2. Vòng đời kiểm thử NUnit & Git Conventional Commits',
        points: [
          '[SetUp] chạy trước mỗi [Test] để khởi tạo trình duyệt sạch; [TearDown] luôn gọi Driver.Quit() & Dispose() để không rò rỉ tiến trình Chrome.',
          'Tạo .gitignore chuẩn .NET (bỏ bin/, obj/, .vs/, TestResults/) trước khi commit đầu tiên.',
          'Quy ước commit: chore: init nunit selenium project, feat: add smoke test open saucedemo.'
        ]
      }
    ],
    practiceExercise: {
      title: 'Thực hành Y1: Tạo dự án SauceDemo.Tests & chạy Smoke Test đầu tiên',
      scenario: 'Khởi tạo dự án NUnit trên .NET 8, cài đặt Selenium.WebDriver, mở trang https://www.saucedemo.com/ và xác nhận tiêu đề trang là "Swag Labs".',
      steps: [
        'Bước 1: Chạy dotnet new nunit -n SauceDemo.Tests -f net8.0 và thêm gói Selenium.WebDriver.',
        'Bước 2: Viết SmokeTests.cs với [SetUp] khởi tạo ChromeDriver, [Test] mở saucedemo.com và Assert.That(driver.Title, Is.EqualTo("Swag Labs")).',
        'Bước 3: Đảm bảo có [TearDown] gọi driver.Quit() và driver.Dispose().',
        'Bước 4: Chạy dotnet test xác nhận 1 Passed, sau đó commit lên Git bằng thông điệp feat: add first selenium smoke test.'
      ],
      expectedOutcome: 'Lệnh dotnet test báo xanh 1/1, không còn tiến trình chromedriver treo nền và lịch sử Git sạch theo Conventional Commits.'
    },
    codeTitle: 'SmokeTests.cs — Test Selenium đầu tiên (Y1)',
    code: `using NUnit.Framework;
using OpenQA.Selenium;
using OpenQA.Selenium.Chrome;

namespace SauceDemo.Tests;

[TestFixture]
public class SmokeTests
{
    private IWebDriver _driver = null!;

    [SetUp]
    public void SetUp() => _driver = new ChromeDriver();

    [Test]
    public void OpenSauceDemo_ShouldDisplaySwagLabsTitle()
    {
        _driver.Navigate().GoToUrl("https://www.saucedemo.com/");
        Assert.That(_driver.Title, Is.EqualTo("Swag Labs"));
    }

    [TearDown]
    public void TearDown()
    {
        _driver?.Quit();
        _driver?.Dispose();
    }
}`
  },
  {
    id: 'Y2',
    lab: 'Bài 2',
    weight: 8,
    title: 'Tự Động Hóa Luồng Nghiệp Vụ & Chiến Lược Chọn Locator',
    tagline: 'Tự động hóa luồng Đăng nhập + Thêm giỏ hàng bằng locator bền vững, đối chiếu trực tiếp DOM thật.',
    criteria: 'Luồng đăng nhập + thêm giỏ hàng, dùng locator ổn định (id / data-test), tránh XPath dài.',
    image: '/images/hero-qa-engineer.jpg',
    imageCaption: 'Kiểm chứng locator trên Chrome DevTools (F12) đạt đúng 1 of 1 trước khi đưa vào mã nguồn Selenium.',
    theoryBlocks: [
      {
        heading: '1. Thứ tự ưu tiên chọn Locator bền vững (Locator Strategy)',
        points: [
          'Ưu tiên #1 — data-test / data-testid: Thuộc tính dành riêng cho automation (VD: [data-test="login-button"] trên SauceDemo), không bị gãy khi đổi giao diện CSS.',
          'Ưu tiên #2 — Id duy nhất: Nhanh nhất trong DOM (By.Id("user-name")).',
          'Ưu tiên #3 — CSS Selector gọn: By.CssSelector(".inventory_item_name") khi không có Id.',
          'Tránh tuyệt đối — XPath tuyệt đối (/html/body/div[2]/div/...) vì chỉ cần thêm 1 thẻ div bao ngoài là toàn bộ bộ test sụp đổ.'
        ]
      },
      {
        heading: '2. Quy tắc kiểm chứng DOM thật (1 of 1)',
        points: [
          'Mở Chrome DevTools (F12) → Tab Elements → Nhấn Ctrl+F / Cmd+F để thử trực tiếp CSS Selector.',
          'Chỉ chấp nhận locator trả về đúng "1 of 1" trên DOM thật của saucedemo.com.',
          'Assert đúng kết quả nghiệp vụ: kiểm tra huy hiệu giỏ hàng [data-test="shopping-cart-badge"] đổi thành "1" thay vì chỉ kiểm tra URL.'
        ]
      }
    ],
    practiceExercise: {
      title: 'Thực hành Y2: Luồng Đăng nhập + Thêm sản phẩm vào giỏ hàng',
      scenario: 'Đăng nhập bằng standard_user / secret_sauce, thêm "Sauce Labs Backpack" vào giỏ hàng và kiểm chứng số lượng trên icon giỏ hàng.',
      steps: [
        'Bước 1: Mở DevTools trên saucedemo.com, xác minh 4 locator thật: [data-test="username"], [data-test="password"], [data-test="login-button"], [data-test="add-to-cart-sauce-labs-backpack"].',
        'Bước 2: Nhập tài khoản mật khẩu, click Login và xác nhận tiêu đề [data-test="title"] hiển thị "Products".',
        'Bước 3: Click nút Add to cart của Backpack, kiểm tra nút đổi sang "Remove".',
        'Bước 4: Đọc text từ [data-test="shopping-cart-badge"] và Assert.That(badge, Is.EqualTo("1")).'
      ],
      expectedOutcome: 'Test chạy trọn vẹn luồng Login → Add to Cart, 100% dùng Id / data-test, không chứa XPath tuyệt đối.'
    },
    codeTitle: 'CartFlowTests.cs — Locator chuẩn data-test (Y2)',
    code: `[Test]
public void AddBackpackToCart_ShouldShowBadgeCountOne()
{
    _driver.Navigate().GoToUrl("https://www.saucedemo.com/");
    _driver.FindElement(By.CssSelector("[data-test='username']")).SendKeys("standard_user");
    _driver.FindElement(By.CssSelector("[data-test='password']")).SendKeys("secret_sauce");
    _driver.FindElement(By.CssSelector("[data-test='login-button']")).Click();

    _driver.FindElement(By.CssSelector("[data-test='add-to-cart-sauce-labs-backpack']")).Click();

    var badge = _driver.FindElement(By.CssSelector("[data-test='shopping-cart-badge']")).Text;
    Assert.That(badge, Is.EqualTo("1"), "Giỏ hàng phải hiển thị đúng 1 sản phẩm.");
}`
  },
  {
    id: 'Y3',
    lab: 'Bài 3',
    weight: 10,
    title: 'Xử Lý Tình Huống Thực Tế & Chờ Tường Minh (Explicit Wait)',
    tagline: 'Triệt tiêu 100% Thread.Sleep, xử lý Flaky Test và chứng minh bộ test ổn định 3 lần liên tiếp.',
    criteria: 'Loại bỏ 100% Thread.Sleep bằng WebDriverWait, chứng minh chạy 3 lần liên tiếp xanh.',
    image: '/images/ai-pair-testing.jpg',
    imageCaption: 'Thay thế hoàn toàn chờ cứng Thread.Sleep bằng WebDriverWait có PollingInterval giúp test vừa nhanh vừa ổn định.',
    theoryBlocks: [
      {
        heading: '1. Tại sao Thread.Sleep() là "Kẻ Thù" của Automation?',
        points: [
          'Lãng phí thời gian: Nếu đặt Thread.Sleep(5000) nhưng phần tử tải xong sau 400ms, bạn mất oan 4.6 giây cho mỗi bước.',
          'Gây Flaky Test (lúc xanh lúc đỏ): Trên máy CI/CD cấu hình yếu, mạng chậm mất 5.2 giây → test Fail dù tính năng không hề lỗi.',
          'Explicit Wait (WebDriverWait) kiểm tra định kỳ mỗi 250–500ms: phần tử sẵn sàng lúc nào là chạy tiếp ngay lúc đó.'
        ]
      },
      {
        heading: '2. Phân biệt Implicit Wait, Explicit Wait & Fluent Wait',
        points: [
          'Implicit Wait: Áp dụng toàn cục cho FindElement, chỉ chờ có mặt trong DOM chứ không chờ hiển thị hay click được — KHÔNG trộn lẫn với Explicit Wait.',
          'Explicit Wait (Khuyên dùng): Chờ đúng điều kiện cụ thể (ElementIsVisible, ElementToBeClickable, UrlContains).',
          'Fluent Wait: Cấu hình PollingInterval = 250ms và IgnoreExceptionTypes(typeof(StaleElementReferenceException)) để chống lỗi DOM re-render.'
        ]
      }
    ],
    practiceExercise: {
      title: 'Thực hành Y3: Viết bộ Wait Helper & chứng minh chạy 3 lần liên tiếp XANH',
      scenario: 'Refactor toàn bộ lệnh FindElement trực tiếp sang WaitUntilVisible / WaitUntilClickable và chạy lặp lại 3 lần liên tiếp không lỗi.',
      steps: [
        'Bước 1: Tạo lớp trợ giúp ExplicitWaitDemo với PollingInterval = 250ms và bỏ qua StaleElementReferenceException.',
        'Bước 2: Thay toàn bộ thao tác Click / SendKeys / GetText sang dùng Explicit Wait.',
        'Bước 3: Tìm kiếm toàn dự án từ khóa "Thread.Sleep" và "Task.Delay" để chắc chắn có 0 kết quả.',
        'Bước 4: Gắn [Repeat(3)] hoặc chạy dotnet test 3 lần liên tiếp và chụp lại kết quả XANH cả 3 lần.'
      ],
      expectedOutcome: '3/3 lần chạy đều XANH ổn định, thời gian chạy nhanh hơn rõ rệt so với chờ cứng.'
    },
    codeTitle: 'ExplicitWaitDemo.cs — Chuẩn Y3 (Zero Thread.Sleep)',
    code: `using OpenQA.Selenium;
using OpenQA.Selenium.Support.UI;
using SeleniumExtras.WaitHelpers;

namespace SauceDemo.Tests.Helpers;

public class ExplicitWaitDemo
{
    public IWebElement WaitUntilClickable(IWebDriver driver, By locator, int timeoutSeconds = 10)
    {
        var wait = new WebDriverWait(driver, TimeSpan.FromSeconds(timeoutSeconds))
        {
            PollingInterval = TimeSpan.FromMilliseconds(250)
        };
        wait.IgnoreExceptionTypes(typeof(StaleElementReferenceException));
        return wait.Until(ExpectedConditions.ElementToBeClickable(locator));
    }
}`
  },
  {
    id: 'Y4',
    lab: 'Bài 4',
    weight: 12,
    title: 'OOP & Kiến Trúc Page Object Model (POM) 4 Tầng',
    tagline: 'Áp dụng Đóng gói & Kế thừa để tách biệt hoàn toàn Test Logic khỏi UI Locator — đổi UI chỉ sửa 1 dòng.',
    criteria: 'BasePage + các Page riêng (Login, Inventory, Checkout), locator private, đổi UI chỉ sửa 1 chỗ.',
    image: '/images/ai-pair-testing.jpg',
    imageCaption: 'Kiến trúc POM tách lớp rõ ràng giúp bảo trì tập trung và tái sử dụng hành vi nghiệp vụ trên toàn bộ test suite.',
    widget: 'pom3d',
    theoryBlocks: [
      {
        heading: '1. Nguyên lý OOP trong Page Object Model',
        points: [
          'Tính đóng gói (Encapsulation): Toàn bộ locator (private readonly By) nằm kín trong lớp Page. Lớp Test không hề biết ID nút bấm là gì.',
          'Tính kế thừa (Inheritance): LoginPage, InventoryPage, CartPage, CheckoutPage đều kế thừa BasePage để dùng chung WaitAndClick, WaitAndType, WaitVisible.',
          'Single Point of Maintenance: Khi Frontend đổi data-test="username", chỉ sửa 1 dòng duy nhất trong LoginPage.cs.'
        ]
      },
      {
        heading: '2. Fluent Interface & Tách biệt trách nhiệm',
        points: [
          'Method trong Page đặt theo ngôn ngữ nghiệp vụ (LoginAs, AddItemToCart, CompleteCheckout) thay vì tên thao tác kỹ thuật.',
          'Lớp Page chỉ trả về dữ liệu hoặc đối tượng Page kế tiếp; mọi lệnh Assert.That(...) phải nằm ở lớp Test.',
          'Không để IWebDriver hoặc By.Id rò rỉ ra ngoài file Test.'
        ]
      }
    ],
    practiceExercise: {
      title: 'Thực hành Y4: Refactor sang BasePage + LoginPage + InventoryPage + CheckoutPage',
      scenario: 'Tổ chức lại toàn bộ kịch bản kiểm thử thành cấu trúc thư mục Pages/ và chứng minh lợi ích sửa 1 chỗ khi UI thay đổi.',
      steps: [
        'Bước 1: Tạo Pages/BasePage.cs chứa protected IWebDriver Driver, WebDriverWait Wait và các hàm WaitAndClick, WaitAndType.',
        'Bước 2: Tạo LoginPage.cs, InventoryPage.cs, CheckoutPage.cs kế thừa BasePage; đặt toàn bộ By locator là private readonly.',
        'Bước 3: Viết lại CheckoutTests.cs chỉ gọi các method nghiệp vụ như loginPage.LoginAs(...) → inventoryPage.AddBackpack() → checkoutPage.SubmitOrder(...).',
        'Bước 4: Kiểm chứng: toàn bộ thư mục Tests/ không còn dòng nào chứa By.Id hoặc By.CssSelector.'
      ],
      expectedOutcome: 'Code Test đọc mượt như kịch bản nghiệp vụ; thay đổi locator chỉ cần cập nhật đúng 1 dòng trong lớp Page tương ứng.'
    },
    codeTitle: 'LoginPage.cs — Đóng gói Locator chuẩn POM (Y4)',
    code: `using OpenQA.Selenium;

namespace SauceDemo.Tests.Pages;

public class LoginPage : BasePage
{
    private readonly By _usernameInput = By.CssSelector("[data-test='username']");
    private readonly By _passwordInput = By.CssSelector("[data-test='password']");
    private readonly By _loginButton = By.CssSelector("[data-test='login-button']");
    private readonly By _errorBanner = By.CssSelector("[data-test='error']");

    public LoginPage(IWebDriver driver, int timeoutSeconds) : base(driver, timeoutSeconds) { }

    public LoginPage Open(string baseUrl)
    {
        Driver.Navigate().GoToUrl(baseUrl);
        return this;
    }

    public void LoginAs(string username, string password)
    {
        WaitAndType(_usernameInput, username);
        WaitAndType(_passwordInput, password);
        WaitAndClick(_loginButton);
    }

    public string GetErrorMessage() => WaitVisible(_errorBanner).Text;
}`
  },
  {
    id: 'Y5',
    lab: 'Bài 5',
    weight: 12,
    title: 'Framework: Cấu Hình Động (appsettings.json) & Data-Driven JSON',
    tagline: 'Tách cấu hình môi trường & dữ liệu kiểm thử ra khỏi code, sinh tự động >= 6 test case từ 1 hàm test.',
    criteria: 'appsettings.json + BaseTest + [TestCaseSource] đọc JSON (>= 6 ca: thường, biên, lỗi).',
    image: '/images/roadmap-y1-y10.jpg',
    imageCaption: 'Tách biệt cấu hình (appsettings.json) và dữ liệu kiểm thử (login_cases.json) giúp chạy linh hoạt trên mọi môi trường.',
    theoryBlocks: [
      {
        heading: '1. Cấu hình đa môi trường với appsettings.json & BaseTest',
        points: [
          'Không hardcode URL, Timeout hay chế độ Headless trong code C# — đặt toàn bộ vào appsettings.json.',
          'Dùng ConfigurationBuilder().AddJsonFile("appsettings.json").AddEnvironmentVariables() để CI/CD có thể ghi đè qua biến môi trường (VD: TestSettings__Headless=true).',
          'BaseTest chịu trách nhiệm đọc cấu hình 1 lần và khởi tạo ChromeDriver đúng theo cấu hình.'
        ]
      },
      {
        heading: '2. Data-Driven Testing với [TestCaseSource] (>= 6 ca JSON)',
        points: [
          'Ca thường (Happy Path): standard_user / secret_sauce → ExpectSuccess = true.',
          'Ca nghiệp vụ đặc biệt: locked_out_user / secret_sauce → lỗi "Sorry, this user has been locked out".',
          'Ca biên & âm tính: bỏ trống Username, bỏ trống Password, bỏ trống cả hai, sai mật khẩu hoặc ký tự đặc biệt.',
          'Gắn .SetName($"Login_{item.CaseName}") để Test Explorer hiển thị tên từng ca rõ ràng.'
        ]
      }
    ],
    practiceExercise: {
      title: 'Thực hành Y5: Nạp 6 ca kiểm thử đăng nhập từ TestData/login_cases.json',
      scenario: 'Xây dựng lớp cấu hình TestSettings, BaseTest đọc appsettings.json và 1 hàm [Test] duy nhất chạy đủ 6 kịch bản đăng nhập từ JSON.',
      steps: [
        'Bước 1: Tạo appsettings.json (BaseUrl, Headless, TimeoutSeconds) và thiết lập CopyToOutputDirectory = PreserveNewest trong .csproj.',
        'Bước 2: Tạo TestData/login_cases.json gồm ít nhất 6 ca (thường, locked_out, rỗng username, rỗng password, rỗng cả hai, sai mật khẩu).',
        'Bước 3: Viết phương thức static IEnumerable<TestCaseData> LoginCases() đọc JSON bằng System.Text.Json.',
        'Bước 4: Chạy dotnet test và kiểm tra Test Explorer tự động sinh đủ 6 test case độc lập.'
      ],
      expectedOutcome: 'Chỉ cần thêm 1 dòng JSON là có thêm test case mới mà không phải sửa hay nhân bản code C#.'
    },
    codeTitle: 'LoginTests.cs — Data-Driven kết hợp POM (Y5)',
    code: `[TestFixture]
[Parallelizable(ParallelScope.Fixtures)]
public class LoginTests : BaseTest
{
    public static IEnumerable<TestCaseData> LoginCases()
    {
        var json = File.ReadAllText("TestData/login_cases.json");
        var cases = JsonSerializer.Deserialize<List<LoginCase>>(json)!;
        foreach (var item in cases)
        {
            yield return new TestCaseData(item)
                .SetName($"Login_{item.CaseName}");
        }
    }

    [Test, TestCaseSource(nameof(LoginCases))]
    public void Login_ShouldBehaveAsExpected(LoginCase data)
    {
        var loginPage = new LoginPage(Driver, Config.TimeoutSeconds);
        loginPage.Open(Config.BaseUrl);
        loginPage.LoginAs(data.Username, data.Password);

        if (data.ExpectSuccess)
        {
            var inventory = new InventoryPage(Driver, Config.TimeoutSeconds);
            Assert.That(inventory.IsLoaded(), Is.True, "Phải điều hướng vào trang sản phẩm.");
        }
        else
        {
            Assert.That(loginPage.GetErrorMessage(), Does.Contain(data.ExpectedError));
        }
    }
}`
  },
  {
    id: 'Y6',
    lab: 'Bài 6',
    weight: 10,
    title: 'Test Runner, Báo Cáo .trx, Logging & Chạy Song Song (Parallel)',
    tagline: 'Rút ngắn tới 65% thời gian chạy test với ParallelScope.Fixtures, xuất báo cáo .trx và tự chụp screenshot khi Fail.',
    criteria: 'ParallelScope.Fixtures, log tiến trình, xuất .trx/HTML, chụp ảnh màn hình khi test rớt.',
    image: '/images/lab-audit-parallel.svg',
    imageCaption: 'So sánh chạy tuần tự vs song song 3 luồng độc lập và cơ chế tự động chụp ảnh bằng chứng khi test thất bại.',
    widget: 'parallel',
    theoryBlocks: [
      {
        heading: '1. Chạy song song an toàn với WebDriver',
        points: [
          'ParallelScope.Fixtures: Mỗi Test Class (LoginTests, CartTests, CheckoutTests) chạy trên một luồng riêng với một instance IWebDriver riêng trong BaseTest.',
          'CẤM dùng biến static cho IWebDriver! Nếu dùng static Driver, các luồng sẽ tranh chấp cùng 1 trình duyệt gây crash ngẫu nhiên.',
          'Giới hạn luồng bằng [assembly: LevelOfParallelism(3)] để phù hợp số nhân CPU cục bộ và GitHub Actions runner.'
        ]
      },
      {
        heading: '2. Logging, Báo cáo .trx & Auto-Screenshot khi Fail',
        points: [
          'Ghi log thời gian thực kèm Thread ID bằng TestContext.Progress.WriteLine(...) để chứng minh chạy song song thực sự.',
          'Xuất báo cáo chuẩn: dotnet test --logger "trx;LogFileName=results.trx".',
          'Trong [TearDown]: khi Outcome == TestStatus.Failed, tự lưu ảnh PNG vào screenshots/ và gắn vào báo cáo bằng TestContext.AddTestAttachment().'
        ]
      }
    ],
    practiceExercise: {
      title: 'Thực hành Y6: Đo tốc độ song song & kiểm tra Auto-Screenshot khi Fail',
      scenario: 'Bật ParallelScope.Fixtures cho 3 lớp Test, xuất báo cáo .trx và tạo 1 lỗi giả lập để xác nhận ảnh PNG được tự động chụp.',
      steps: [
        'Bước 1: Thêm [assembly: LevelOfParallelism(3)] và gắn [Parallelizable(ParallelScope.Fixtures)] cho các lớp Test.',
        'Bước 2: Chạy dotnet test --logger "trx;LogFileName=results.trx" và so sánh thời gian với khi tắt song song.',
        'Bước 3: Cố tình sửa sai ExpectedError trong 1 ca để test Fail → kiểm tra file ảnh vừa lưu trong thư mục screenshots/.',
        'Bước 4: Khôi phục lại dữ liệu đúng và chạy lại xác nhận toàn bộ XANH.'
      ],
      expectedOutcome: 'Thời gian thực thi giảm 40–65%, file results.trx đầy đủ kết quả và ảnh screenshot khi lỗi hiển thị đúng màn hình tại thời điểm Fail.'
    },
    codeTitle: 'BaseTest.cs — TearDown tự chụp ảnh màn hình khi Fail (Y6)',
    code: `[TearDown]
public void TearDown()
{
    var outcome = TestContext.CurrentContext.Result.Outcome.Status;
    if (outcome == TestStatus.Failed && Driver is ITakesScreenshot ts)
    {
        Directory.CreateDirectory("screenshots");
        var safeName = string.Join("_",
            TestContext.CurrentContext.Test.Name.Split(Path.GetInvalidFileNameChars()));
        var filePath = Path.Combine("screenshots", $"{safeName}_{DateTime.Now:yyyyMMdd_HHmmss}.png");
        ts.GetScreenshot().SaveAsFile(filePath);
        TestContext.AddTestAttachment(filePath, "Screenshot on Failure");
    }

    Driver?.Quit();
    Driver?.Dispose();
}`
  },
  {
    id: 'Y7',
    lab: 'Bài 7',
    weight: 13,
    title: 'Khai Thác AI Có Kiểm Soát & Thẩm Định Hallucination (Trọng Tâm)',
    tagline: 'Làm chủ quy trình AI Soạn – Người Duyệt: viết Prompt chuẩn R-C-C-O, lọc GIỮ/BỎ/SỬA và bắt lỗi ảo giác AI.',
    criteria: 'Lưu prompt + bảng chọn lọc GIỮ/BỎ/SỬA (>= 3 ca loại), checklist 6 điểm & bắt ít nhất 1 lần AI sai.',
    image: '/images/ai-impact-workflow.jpg',
    imageCaption: 'AI hỗ trợ sinh nhanh kịch bản và khung code; kỹ sư QA chịu trách nhiệm kiểm chứng DOM thật và duyệt trước khi commit.',
    widget: 'audit',
    theoryBlocks: [
      {
        heading: '1. Công thức Prompt R-C-C-O & Bảng chọn lọc GIỮ / BỎ / SỬA',
        points: [
          'R-C-C-O: Role (Senior QA .NET 8) + Context (HTML DOM thật & chữ ký BasePage) + Constraints (cấm Thread.Sleep, chỉ dùng locator cung cấp) + Output (JSON / POM).',
          'GIỮ: Các ca chuẩn nghiệp vụ và ca biên thực tế (standard_user, locked_out_user, bỏ trống password, sai mật khẩu).',
          'SỬA: Ca đúng ý nhưng sai câu thông báo lỗi kỳ vọng của SauceDemo.',
          'BỎ (>= 3 ca): Ca "Quên mật khẩu", "Google OAuth", "CAPTCHA" — những chức năng không hề tồn tại trên saucedemo.com.'
        ]
      },
      {
        heading: '2. Checklist Thẩm Định 6 Điểm (Bắt buộc trước khi Commit)',
        points: [
          '1. Locator thật 100% đã kiểm tra bằng DevTools (F12) trên trang thật.',
          '2. Zero Thread.Sleep / Task.Delay ẩn trong code AI sinh.',
          '3. Đúng chuẩn POM (locator private trong Page, không rò rỉ ra Test).',
          '4. Assert đúng nghiệp vụ (không dùng Assert.Pass() hay check URL hời hợt).',
          '5. Tương thích Headless CI và không hardcode thông tin nhạy cảm / URL.'
        ]
      }
    ],
    practiceExercise: {
      title: 'Thực hành Y7: Lập hồ sơ Prompt, bảng GIỮ/BỎ/SỬA và bắt lỗi AI sai',
      scenario: 'Yêu cầu AI sinh 10 test case + mã nguồn CheckoutPage cho SauceDemo, sau đó thẩm định bằng Checklist 6 điểm và lưu minh chứng vào docs/ai-audit/.',
      steps: [
        'Bước 1: Lưu nguyên văn Prompt (theo R-C-C-O) và phản hồi gốc của AI vào docs/ai-audit/prompt-log.md.',
        'Bước 2: Lập bảng phân loại GIỮ / SỬA / BỎ cho từng ca AI đề xuất, nêu rõ lý do loại bỏ >= 3 ca.',
        'Bước 3: Trích dẫn tối thiểu 1 đoạn code AI sinh sai (bịa locator, chèn Thread.Sleep hoặc Assert sai DOM) đặt cạnh bản bạn đã sửa.',
        'Bước 4: Chạy thử phòng Lab tương tác ngay bên dưới để thực hành quét lỗi AI.'
      ],
      expectedOutcome: 'Hồ sơ thẩm định minh bạch, chứng minh năng lực kiểm soát và phản biện AI của kỹ sư QA.'
    },
    codeTitle: 'Case Study Y7 — Code AI sinh sai (Hallucination) vs Code Kỹ sư sửa',
    code: `// ❌ CODE AI SINH SAI (Hallucination):
// 1. Bịa locator không tồn tại: By.Id("btn-submit-login") -> thật là By.Id("login-button")
// 2. Chèn Thread.Sleep(3000) -> vi phạm Y3
// 3. Assert sai: SauceDemo không có id="welcome-msg"
driver.FindElement(By.Id("btn-submit-login")).Click();
Thread.Sleep(3000);
Assert.That(driver.FindElement(By.Id("welcome-msg")).Text, Is.EqualTo("Welcome"));

// ✅ CODE KỸ SƯ ĐÃ THẨM ĐỊNH & SỬA:
WaitAndClick(_loginButton);
Assert.That(inventoryPage.GetHeaderTitle(), Is.EqualTo("Products"));`
  },
  {
    id: 'Y8',
    lab: 'Bài 8',
    weight: 8,
    title: 'Git Nâng Cao: Feature Branch, Pull Request & Xử Lý Merge Conflict',
    tagline: 'Làm việc theo quy trình nhóm chuẩn doanh nghiệp: nhánh tính năng, Pull Request Review và xử lý xung đột an toàn.',
    criteria: '>= 1 nhánh tính năng + 1 PR thật đã merge, commit sạch, mô phỏng & xử lý conflict.',
    image: '/images/team-review.jpg',
    imageCaption: 'Quy trình Feature Branch → Pull Request → Review & Merge giúp bảo vệ nhánh main luôn xanh và ổn định.',
    theoryBlocks: [
      {
        heading: '1. Quy trình Nhánh tính năng (Feature Branch) & Pull Request',
        points: [
          'Không push trực tiếp tính năng lớn lên main — tách nhánh rõ ràng: feat/checkout-pom, fix/login-locator, ci/github-actions.',
          'Mỗi Pull Request cần có mô tả ngắn gọn: mục tiêu thay đổi, danh sách file chính và kết quả chạy dotnet test.',
          'Giữ lịch sử commit sạch theo Conventional Commits (feat:, fix:, refactor:, test:, ci:, docs:).'
        ]
      },
      {
        heading: '2. Kỹ năng xử lý Merge Conflict bài bản',
        points: [
          'Conflict xảy ra khi 2 nhánh cùng chỉnh sửa cùng một vùng dòng trên 1 file (VD: appsettings.json hoặc LoginPage.cs).',
          'Chạy git fetch origin && git merge origin/main, mở file xung đột, chọn giữ nội dung hợp lệ và xóa sạch các dấu marker <<<<<<<, =======, >>>>>>>.',
          'Bắt buộc chạy lại dotnet test XANH sau khi giải quyết conflict rồi mới commit hoàn tất merge.'
        ]
      }
    ],
    practiceExercise: {
      title: 'Thực hành Y8: Tạo Feature Branch, mô phỏng Merge Conflict & Merge PR thật',
      scenario: 'Tạo nhánh feat/checkout-flow, cố tình tạo xung đột trên appsettings.json giữa main và nhánh tính năng, giải quyết xung đột và hoàn tất Merge PR.',
      steps: [
        'Bước 1: Tạo nhánh mới: git checkout -b feat/checkout-flow và commit mã nguồn CheckoutTests.cs.',
        'Bước 2: Chỉnh sửa dòng TimeoutSeconds trên cả main và feat/checkout-flow để mô phỏng Merge Conflict.',
        'Bước 3: Chạy git merge main trên nhánh tính năng, giải quyết xung đột sạch sẽ, chạy dotnet test xác nhận XANH.',
        'Bước 4: Push nhánh lên GitHub, tạo Pull Request vào main, review diff và nhấn Merge Pull Request.'
      ],
      expectedOutcome: 'Repository có ít nhất 1 PR thật ở trạng thái Merged, có minh chứng xử lý conflict sạch sẽ và nhánh main chạy xanh.'
    },
    codeTitle: 'git-workflow.sh — Chuỗi lệnh chuẩn nhánh & xử lý conflict (Y8)',
    code: `# 1. Tạo nhánh tính năng từ main mới nhất
git checkout main
git pull origin main
git checkout -b feat/checkout-flow

# 2. Commit sạch theo Conventional Commits
git add Pages/CheckoutPage.cs Tests/CheckoutTests.cs
git commit -m "feat: add checkout page object and e2e test"

# 3. Đồng bộ main & xử lý conflict (nếu có)
git fetch origin
git merge origin/main
# -> Sửa conflict, bỏ marker <<<<<<< ======= >>>>>>>
dotnet test
git add . && git commit -m "fix: resolve merge conflict in appsettings"

# 4. Push nhánh để mở Pull Request trên GitHub
git push -u origin feat/checkout-flow`
  },
  {
    id: 'Y9',
    lab: 'Bài 8',
    weight: 12,
    title: 'CI/CD Tự Động Với GitHub Actions (Headless Chrome)',
    tagline: 'Tự động build & chạy toàn bộ bộ test Selenium trên ubuntu-latest mỗi khi push/PR, lưu artifact làm bằng chứng.',
    criteria: '.github/workflows/tests.yml chạy Chrome headless, chứng minh CI Đỏ -> Sửa -> CI Xanh.',
    image: '/images/cicd-server.jpg',
    imageCaption: 'GitHub Actions runner thực thi Chrome Headless tự động và tải lên báo cáo .trx + ảnh screenshot sau mỗi lần chạy.',
    theoryBlocks: [
      {
        heading: '1. Cấu hình Chrome Headless trên Linux Runner (ubuntu-latest)',
        points: [
          'Máy ảo CI không có màn hình GUI → bắt buộc truyền cờ --headless=new, --no-sandbox, --disable-dev-shm-usage và --window-size=1920,1080.',
          'Truyền biến môi trường TestSettings__Headless: "true" trong file YAML để không phải sửa appsettings.json khi đẩy lên GitHub.',
          'Dùng if: always() ở bước actions/upload-artifact@v4 để dù test Đỏ hay Xanh vẫn lưu lại file .trx và screenshots/*.png.'
        ]
      },
      {
        heading: '2. Kịch bản chứng minh CI hoạt động thực chất (Đỏ → Sửa → Xanh)',
        points: [
          'Giai đoạn 1 (CI Đỏ): Cố tình tạo 1 Assert sai → Push → CI tự chạy và báo ĐỎ kèm ảnh screenshot lỗi trong Artifacts.',
          'Giai đoạn 2 (Phân tích & Sửa): Đọc stack trace từ log GitHub Actions, sửa đúng Assert và commit fix:.',
          'Giai đoạn 3 (CI Xanh): Push lại → Pipeline tự kích hoạt và chuyển XANH.'
        ]
      }
    ],
    practiceExercise: {
      title: 'Thực hành Y9: Tạo workflow tests.yml & thực hiện chu trình CI Đỏ → Sửa → CI Xanh',
      scenario: 'Cấu hình GitHub Actions tự chạy bộ test Selenium Headless trên mỗi lần push/PR vào main và chứng minh khả năng phát hiện lỗi tự động.',
      steps: [
        'Bước 1: Tạo file .github/workflows/tests.yml theo mẫu bên dưới.',
        'Bước 2: Cố tình làm sai 1 Assert, push lên GitHub và chụp ảnh màn hình tab Actions hiển thị trạng thái ĐỎ.',
        'Bước 3: Tải artifact test-artifacts về để kiểm tra file .trx và ảnh screenshot lỗi.',
        'Bước 4: Sửa lại Assert đúng, push commit fix: và chụp lại màn hình CI chuyển XANH.'
      ],
      expectedOutcome: 'Tab GitHub Actions lưu đầy đủ lịch sử 1 lần chạy ĐỎ (bắt lỗi thật) và 1 lần chạy XANH sau khi sửa, kèm Artifact tải được.'
    },
    codeTitle: '.github/workflows/tests.yml — CI/CD chuẩn Y9',
    code: `name: SauceDemo Selenium CI

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  e2e-tests:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Setup .NET 8
        uses: actions/setup-dotnet@v4
        with:
          dotnet-version: '8.0.x'
      - name: Restore & Build
        run: dotnet build --configuration Release
      - name: Run Selenium Tests (Headless)
        env:
          TestSettings__Headless: "true"
        run: dotnet test --no-build --configuration Release --logger "trx;LogFileName=results.trx"
      - name: Upload Test Results & Screenshots
        if: always()
        uses: actions/upload-artifact@v4
        with:
          name: test-artifacts
          path: |
            **/TestResults/*.trx
            **/screenshots/*.png`
  },
  {
    id: 'Y10',
    lab: 'Bài 8',
    weight: 10,
    title: 'Đóng Gói Nghề Nghiệp: README, CI Badge & Dự Án Demo Hoàn Chỉnh',
    tagline: 'Biến bài Assignment thành dự án Portfolio chuyên nghiệp — clone về chạy được ngay và gây ấn tượng với nhà tuyển dụng.',
    criteria: 'README đủ mục + badge CI + ảnh minh họa chạy được từ repo trống; GitHub profile chuyên nghiệp.',
    image: '/images/demo-saucedemo-architecture.svg',
    imageCaption: 'Tổng thể dự án mẫu SauceDemo.Tests (.NET 8) hoàn chỉnh: cấu trúc POM, E2E flow, báo cáo .trx, screenshots và CI Badge.',
    widget: 'demo',
    theoryBlocks: [
      {
        heading: '1. Checklist README.md chuyên nghiệp',
        points: [
          'Đầu trang có GitHub Actions Status Badge (passing) + công nghệ sử dụng (.NET 8, NUnit 4, Selenium WebDriver).',
          'Mô tả ngắn gọn kiến trúc POM, sơ đồ cây thư mục và hướng dẫn chạy từ repo trống chỉ trong 3 lệnh (git clone → dotnet restore → dotnet test).',
          'Đính kèm ảnh minh họa: Test Explorer XANH, log chạy song song, ảnh CI Actions và bảng tóm tắt thẩm định AI (Y7).'
        ]
      },
      {
        heading: '2. Kiểm thử "Repo Trống" & Chăm chút GitHub Profile',
        points: [
          'Tự clone repo của chính mình sang một thư mục mới tinh và chạy dotnet test — đảm bảo chạy XANH ngay lập tức trên mọi môi trường.',
          'Ghim (Pin) dự án kiểm thử này lên đầu GitHub Profile, bổ sung mô tả repository và các topic tag (selenium, nunit, dotnet, qa-automation).'
        ]
      }
    ],
    practiceExercise: {
      title: 'Thực hành Y10: Hoàn thiện README.md & kiểm tra clone-and-run từ thư mục trống',
      scenario: 'Soạn README.md chuyên nghiệp có CI Badge, kiểm tra lại toàn bộ mã nguồn dự án mẫu bên dưới và chạy thử từ bản clone sạch.',
      steps: [
        'Bước 1: Gắn Markdown CI Badge từ tab Actions của GitHub vào dòng đầu tiên của README.md.',
        'Bước 2: Điền đủ 5 mục: Giới thiệu & Kiến trúc, Công nghệ, Hướng dẫn chạy Local & Headless, Kết quả minh họa, Tóm tắt thẩm định AI.',
        'Bước 3: Clone repo sang thư mục khác và chạy thử dotnet test để đảm bảo không thiếu file cấu hình hay hardcode đường dẫn máy cá nhân.',
        'Bước 4: Khám phá trực tiếp mã nguồn dự án mẫu SauceDemo.Tests ngay bên dưới để đối chiếu từng file.'
      ],
      expectedOutcome: 'Repository hoàn chỉnh chuẩn Portfolio, README rõ ràng, CI Badge xanh và bất kỳ ai clone về đều chạy được ngay.'
    },
    codeTitle: 'README.md — Mẫu phần đầu có CI Badge & Quick Start (Y10)',
    code: `# SauceDemo Automation Framework (.NET 8 + NUnit + Selenium)

![SauceDemo Selenium CI](https://github.com/<username>/<repo>/actions/workflows/tests.yml/badge.svg)

## Quick Start (Chạy từ repo trống)
\`\`\`bash
git clone https://github.com/<username>/<repo>.git
cd SauceDemo.Tests
dotnet restore
dotnet test --logger "trx;LogFileName=results.trx"
\`\`\`

## Chạy chế độ Headless giống CI/CD
\`\`\`bash
TestSettings__Headless=true dotnet test --configuration Release
\`\`\``
  }
];
