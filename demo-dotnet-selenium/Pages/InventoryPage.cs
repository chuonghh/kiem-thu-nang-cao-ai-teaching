using OpenQA.Selenium;

namespace SauceDemo.Tests.Pages;

public sealed class InventoryPage : BasePage
{
    private readonly By _pageTitle = By.CssSelector("[data-test='title']");
    private readonly By _addBackpack = By.Id("add-to-cart-sauce-labs-backpack");
    private readonly By _cartBadge = By.CssSelector("[data-test='shopping-cart-badge']");
    private readonly By _cartLink = By.CssSelector("[data-test='shopping-cart-link']");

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
}
