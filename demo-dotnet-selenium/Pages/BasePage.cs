using OpenQA.Selenium;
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
}
