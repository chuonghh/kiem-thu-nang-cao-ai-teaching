using System.Text.Json;
using NUnit.Framework;
using SauceDemo.Tests.Pages;

namespace SauceDemo.Tests.Tests;

public sealed record LoginCase(
    string CaseName,
    string Username,
    string Password,
    bool ExpectSuccess,
    string ExpectedError);

[TestFixture]
[Parallelizable(ParallelScope.Fixtures)]
public sealed class LoginTests : BaseTest
{
    public static IEnumerable<TestCaseData> LoginCases()
    {
        var json = File.ReadAllText(Path.Combine(AppContext.BaseDirectory, "TestData", "login_cases.json"));
        var cases = JsonSerializer.Deserialize<List<LoginCase>>(json)!;
        foreach (var item in cases)
        {
            yield return new TestCaseData(item).SetName($"Login_{item.CaseName}");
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
}
