using NUnit.Framework;
using SauceDemo.Tests.Pages;

namespace SauceDemo.Tests.Tests;

[TestFixture]
[Parallelizable(ParallelScope.Fixtures)]
public sealed class CartTests : BaseTest
{
    [Test]
    public void AddBackpackToCart_ShouldIncrementCartBadgeToOne()
    {
        var loginPage = new LoginPage(Driver, Config.TimeoutSeconds);
        loginPage.Open(Config.BaseUrl);
        loginPage.LoginAs("standard_user", "secret_sauce");

        var inventory = new InventoryPage(Driver, Config.TimeoutSeconds);
        Assert.That(inventory.IsLoaded(), Is.True);

        inventory.AddBackpackToCart();
        Assert.That(inventory.GetCartCount(), Is.EqualTo("1"));

        inventory.OpenCart();
        Assert.That(Driver.Url, Does.Contain("cart.html"));
    }
}
