using NUnit.Framework;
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
}
