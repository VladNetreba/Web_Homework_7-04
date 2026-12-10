let page;

beforeEach(async () => {
  page = await browser.newPage();
  //await page.goto("https://github.com/team");
});

afterEach(async () => {
  await page.close();
});

describe("Github page tests", () => {

  beforeEach(async () => {
    await page.goto("https://github.com/team");
  });

  test("The h1 header content'", async () => {
    const firstLink = await page.$("header div div a");
    await firstLink.click();
    await page.waitForSelector('h1');
    const title2 = await page.title();
    expect(title2).toEqual('GitHub: Where the world builds software · GitHub');
  }, 60000);

  test("The first link attribute", async () => {
    const actual = await page.$eval("a", link => link.getAttribute('href') );
    expect(actual).toEqual("#start-of-content");
  }, 60000);

  test("The page contains Sign in button", async () => {
    const btnSelector = ".btn-large-mktg.btn-mktg";
    await page.waitForSelector(btnSelector, {
      visible: true,
    });
    const actual = await page.$eval(btnSelector, link => link.textContent);
    expect(actual).toContain("Sign up for free")
  }, 60000);
});



describe("Github other pages tests", () => {
  const enterpriseHeading = "GitHub for Enterprise";
  const resourcesHeading = "Find it. Learn it. Build it.";
  const pricingHeading = "Try the Copilot-powered platform";

  test("Enterprise page heading", async () => {
    await page.goto("https://github.com/enterprise");
    await page.waitForSelector("h1");

    const heading = await page.$eval("h1", el => el.textContent.trim());
    expect(heading).toBe(enterpriseHeading);
  }, 60000);

  test("Resources page heading", async () => {
    await page.goto("https://github.com/resources");
    await page.waitForSelector("h1");

    const heading = await page.$eval("h1", el => el.textContent.trim());
    expect(heading).toBe(resourcesHeading);
  }, 60000);

  test("Pricing page heading", async () => {
    await page.goto("https://github.com/pricing");
    await page.waitForSelector("h1");

    const heading = await page.$eval("h1", el => el.textContent.trim());
    expect(heading).toBe(pricingHeading);
  }, 60000);
});
