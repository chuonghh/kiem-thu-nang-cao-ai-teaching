export const demoProjectFiles = [
  {
    path: 'SauceDemo.Tests.csproj',
    lang: 'xml',
    description: 'Cấu hình project .NET 8, NUnit 4, Selenium WebDriver 4 & Configuration.',
    content: `<Project Sdk="Microsoft.NET.Sdk">
  <PropertyGroup>
    <TargetFramework>net8.0</TargetFramework>
    <ImplicitUsings>enable</ImplicitUsings>
    <Nullable>enable</Nullable>
    <IsPackable>false</IsPackable>
  </PropertyGroup>

  <ItemGroup>
    <PackageReference Include="Microsoft.Extensions.Configuration" Version="8.0.0" />
    <PackageReference Include="Microsoft.Extensions.Configuration.Binder" Version="8.0.2" />
    <PackageReference Include="Microsoft.Extensions.Configuration.EnvironmentVariables" Version="8.0.0" />
    <PackageReference Include="Microsoft.Extensions.Configuration.Json" Version="8.0.1" />
    <PackageReference Include="Microsoft.NET.Test.Sdk" Version="17.11.1" />
    <PackageReference Include="NUnit" Version="4.2.2" />
    <PackageReference Include="NUnit3TestAdapter" Version="4.6.0" />
    <PackageReference Include="Selenium.Support" Version="4.26.1" />
    <PackageReference Include="Selenium.WebDriver" Version="4.26.1" />
    <PackageReference Include="DotNetSeleniumExtras.WaitHelpers" Version="3.11.0" />
  </ItemGroup>

  <ItemGroup>
    <None Update="appsettings.json">
      <CopyToOutputDirectory>PreserveNewest</CopyToOutputDirectory>
    </None>
    <None Update="TestData\\login_cases.json">
      <CopyToOutputDirectory>PreserveNewest</CopyToOutputDirectory>
    </None>
  </ItemGroup>
</Project>`
  },
  {
    path: 'appsettings.json',
    lang: 'json',
    description: 'Tách cấu hình môi trường (URL, Browser, Headless, Timeout) khỏi mã nguồn test.',
    content: `{
  "TestSettings": {
    "BaseUrl": "https://www.saucedemo.com/",
    "Browser": "Chrome",
    "Headless": false,
    "TimeoutSeconds": 10
  }
}`
  },
  {
    path: 'Config/TestSettings.cs',
    lang: 'csharp',
    description: 'Model & Loader đọc cấu hình từ appsettings.json và biến môi trường CI.',
    content: `using Microsoft.Extensions.Configuration;

namespace SauceDemo.Tests.Config;

public sealed class TestSettings
{
    public string BaseUrl { get; set; } = "https://www.saucedemo.com/";
    public string Browser { get; set; } = "Chrome";
    public bool Headless { get; set; } = false;
    public int TimeoutSeconds { get; set; } = 10;

    public static TestSettings Load()
    {
        var config = new ConfigurationBuilder()
            .SetBasePath(AppContext.BaseDirectory)
            .AddJsonFile("appsettings.json", optional: false, reloadOnChange: false)
            .AddEnvironmentVariables()
            .Build();

        return config.GetSection("TestSettings").Get<TestSettings>() ?? new TestSettings();
    }
}`
  },
  {
    path: 'Pages/BasePage.cs',
    lang: 'csharp',
    description: 'Lớp nền tảng POM cung cấp Explicit Wait (WebDriverWait), không dùng Thread.Sleep.',
    content: `using OpenQA.Selenium;
using OpenQA.Selenium.Support.UI;
using SeleniumExtras.WaitHelpers;

namespace SauceDemo.Tests.Pages;

public abstract class BasePage
{
    protected readonly IWebDriver Driver;
    protected readonly WebDriverWait Wait;

    protected BasePage(IWebDriver driver, int timeoutSeconds = 10)
    {
        Driver = driver;
        Wait = new WebDriverWait(driver, TimeSpan.FromSeconds(timeoutSeconds))
        {
            PollingInterval = TimeSpan.FromMilliseconds(250)
        };
        Wait.IgnoreExceptionTypes(typeof(StaleElementReferenceException));
    }

    protected IWebElement WaitVisible(By locator)
        => Wait.Until(ExpectedConditions.ElementIsVisible(locator));

    protected IWebElement WaitClickable(By locator)
        => Wait.Until(ExpectedConditions.ElementToBeClickable(locator));

    protected void WaitAndClick(By locator)
        => WaitClickable(locator).Click();

    protected void WaitAndType(By locator, string text)
    {
        var el = WaitVisible(locator);
        el.Clear();
        el.SendKeys(text);
    }
}`
  },
  {
    path: 'Pages/LoginPage.cs',
    lang: 'csharp',
    description: 'Page Object cho màn hình Đăng nhập — toàn bộ locator đóng gói private.',
    content: `using OpenQA.Selenium;

namespace SauceDemo.Tests.Pages;

public sealed class LoginPage : BasePage
{
    private readonly By _usernameInput = By.Id("user-name");
    private readonly By _passwordInput = By.Id("password");
    private readonly By _loginButton   = By.Id("login-button");
    private readonly By _errorBanner   = By.CssSelector("[data-test='error']");

    public LoginPage(IWebDriver driver, int timeoutSeconds)
        : base(driver, timeoutSeconds) { }

    public LoginPage Open(string baseUrl)
    {
        Driver.Navigate().GoToUrl(baseUrl);
        WaitVisible(_loginButton);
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
    path: 'Pages/InventoryPage.cs',
    lang: 'csharp',
    description: 'Page Object cho trang Sản phẩm & Giỏ hàng (hỗ trợ luồng Y2 & Y4).',
    content: `using OpenQA.Selenium;

namespace SauceDemo.Tests.Pages;

public sealed class InventoryPage : BasePage
{
    private readonly By _pageTitle     = By.CssSelector("[data-test='title']");
    private readonly By _addBackpack   = By.Id("add-to-cart-sauce-labs-backpack");
    private readonly By _cartBadge     = By.CssSelector("[data-test='shopping-cart-badge']");
    private readonly By _cartLink      = By.CssSelector("[data-test='shopping-cart-link']");

    public InventoryPage(IWebDriver driver, int timeoutSeconds)
        : base(driver, timeoutSeconds) { }

    public bool IsLoaded() => WaitVisible(_pageTitle).Text == "Products";

    public InventoryPage AddBackpackToCart()
    {
        WaitAndClick(_addBackpack);
        return this;
    }

    public string GetCartCount() => WaitVisible(_cartBadge).Text;

    public void OpenCart() => WaitAndClick(_cartLink);
}`
  },
  {
    path: 'TestData/login_cases.json',
    lang: 'json',
    description: 'Bộ 6 ca Data-Driven phủ đủ: ca thường, ca bị khóa, ca biên rỗng và ca sai mật khẩu.',
    content: `[
  {
    "CaseName": "Valid_StandardUser",
    "Username": "standard_user",
    "Password": "secret_sauce",
    "ExpectSuccess": true,
    "ExpectedError": ""
  },
  {
    "CaseName": "Valid_ProblemUser",
    "Username": "problem_user",
    "Password": "secret_sauce",
    "ExpectSuccess": true,
    "ExpectedError": ""
  },
  {
    "CaseName": "Error_LockedOutUser",
    "Username": "locked_out_user",
    "Password": "secret_sauce",
    "ExpectSuccess": false,
    "ExpectedError": "Sorry, this user has been locked out."
  },
  {
    "CaseName": "Error_WrongPassword",
    "Username": "standard_user",
    "Password": "wrong_password_123",
    "ExpectSuccess": false,
    "ExpectedError": "Username and password do not match"
  },
  {
    "CaseName": "Boundary_EmptyUsername",
    "Username": "",
    "Password": "secret_sauce",
    "ExpectSuccess": false,
    "ExpectedError": "Username is required"
  },
  {
    "CaseName": "Boundary_EmptyPassword",
    "Username": "standard_user",
    "Password": "",
    "ExpectSuccess": false,
    "ExpectedError": "Password is required"
  }
]`
  },
  {
    path: 'Tests/BaseTest.cs',
    lang: 'csharp',
    description: 'Khởi tạo ChromeDriver hỗ trợ Headless CI & tự chụp Screenshot khi Fail.',
    content: `using NUnit.Framework;
using NUnit.Framework.Interfaces;
using OpenQA.Selenium;
using OpenQA.Selenium.Chrome;
using SauceDemo.Tests.Config;

[assembly: Parallelizable(ParallelScope.Fixtures)]
[assembly: LevelOfParallelism(3)]

namespace SauceDemo.Tests.Tests;

public abstract class BaseTest
{
    protected IWebDriver Driver = null!;
    protected TestSettings Config = null!;

    [SetUp]
    public void SetUp()
    {
        Config = TestSettings.Load();
        var options = new ChromeOptions();
        if (Config.Headless)
        {
            options.AddArgument("--headless=new");
            options.AddArgument("--no-sandbox");
            options.AddArgument("--disable-dev-shm-usage");
        }
        options.AddArgument("--window-size=1920,1080");

        Driver = new ChromeDriver(options);
        TestContext.Progress.WriteLine($"[START] {TestContext.CurrentContext.Test.Name}");
    }

    [TearDown]
    public void TearDown()
    {
        if (TestContext.CurrentContext.Result.Outcome.Status == TestStatus.Failed
            && Driver is ITakesScreenshot screenshotDriver)
        {
            Directory.CreateDirectory("screenshots");
            var safeName = string.Join("_",
                TestContext.CurrentContext.Test.Name.Split(Path.GetInvalidFileNameChars()));
            var path = Path.Combine("screenshots", $"{safeName}_{DateTime.Now:yyyyMMdd_HHmmss}.png");
            screenshotDriver.GetScreenshot().SaveAsFile(path);
            TestContext.AddTestAttachment(path, "Failure Screenshot");
        }

        Driver.Quit();
        Driver.Dispose();
    }
}`
  }
];
