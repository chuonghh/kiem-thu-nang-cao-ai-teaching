using OpenQA.Selenium;

namespace SauceDemo.Tests.Pages;

public sealed class LoginPage : BasePage
{
    private readonly By _usernameInput = By.Id("user-name");
    private readonly By _passwordInput = By.Id("password");
    private readonly By _loginButton = By.Id("login-button");
    private readonly By _errorBanner = By.CssSelector("[data-test='error']");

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
}
