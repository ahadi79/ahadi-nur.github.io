import { expect, test } from "@playwright/test";

test.describe("home page", () => {
  test("renders the hero and every section", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Business Analyst",
    );
    for (const name of [
      "About Me",
      "Analysis Work",
      "My Projects",
      "Certificates",
      "Get In Touch",
    ]) {
      await expect(page.getByRole("heading", { level: 2, name })).toBeAttached();
    }
    await expect(page.locator("#about")).toContainText(
      "African Fashion and Arts Movement",
    );
  });

  test("sections fade in when scrolled into view", async ({ page }) => {
    await page.goto("/");
    const heading = page.getByRole("heading", { level: 2, name: "About Me" });
    await heading.scrollIntoViewIfNeeded();
    // Playwright treats opacity: 0 as visible, so assert the reveal finished.
    await expect(heading).toHaveCSS("opacity", "1");
    await expect
      .poll(() => heading.evaluate((el) => getComputedStyle(el.parentElement!).opacity))
      .toBe("1");
  });

  test("nav links scroll to their sections", async ({ page, isMobile }) => {
    await page.goto("/");
    if (isMobile) await page.getByRole("button", { name: "Open menu" }).click();
    const nav = page.getByRole("banner");
    await nav.getByRole("link", { name: "Projects" }).click();
    await expect(page).toHaveURL(/#projects$/);
    await expect(
      page.getByRole("heading", { level: 2, name: "My Projects" }),
    ).toBeInViewport();
  });

  test("case-study modal opens and closes with the keyboard", async ({ page }) => {
    await page.goto("/#projects");
    const trigger = page.getByRole("button", { name: "Read Case Study" }).first();
    await trigger.click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog).toContainText("Business implication");
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(trigger).toBeFocused();
  });

  test("projects and analysis work reveal additional items", async ({
    page,
    isMobile,
  }) => {
    await page.goto("/");

    const projects = page.locator("#projects");
    const projectGrid = projects.locator(".grid").first();
    await expect
      .poll(() =>
        projectGrid.evaluate(
          (element) => getComputedStyle(element).gridTemplateColumns.split(" ").length,
        ),
      )
      .toBe(isMobile ? 1 : 4);
    await expect(
      projects.getByRole("heading", {
        level: 3,
        name: "Hospital Appointment Booking System",
      }),
    ).toBeVisible();
    await expect(
      projects.getByRole("heading", {
        level: 3,
        name: "Customer Churn SQL Analysis",
      }),
    ).toBeVisible();
    await expect(
      projects.getByRole("heading", {
        level: 3,
        name: "Financial Market Performance Dashboard",
      }),
    ).toBeVisible();
    await expect(
      projects.getByRole("heading", {
        level: 3,
        name: "Inventory & Procurement Management System (IPMS)",
      }),
    ).toBeVisible();
    await projects.getByRole("button", { name: "See more" }).click();
    await expect(
      projects.getByRole("heading", {
        level: 3,
        name: "TaskFlow Seat Wall Upgrade",
      }),
    ).toBeVisible();
    await expect(
      projects.getByRole("heading", {
        level: 3,
        name: "Email Campaign Performance Dashboard",
      }),
    ).toBeVisible();
    await projects.getByRole("button", { name: "Show less" }).click();
    await expect(
      projects.getByRole("heading", {
        level: 3,
        name: "TaskFlow Seat Wall Upgrade",
      }),
    ).toBeHidden();
    await expect(
      projects.getByRole("heading", {
        level: 3,
        name: "Email Campaign Performance Dashboard",
      }),
    ).toBeHidden();

    const analysisWork = page.locator("#analysis-work");
    const analysisHeadings = analysisWork.getByRole("heading", { level: 3 });
    await expect(analysisHeadings).toHaveCount(3);
    await expect(analysisHeadings.nth(0)).toHaveText(
      "Hospital Appointment Booking Analysis",
    );
    await expect(analysisHeadings.nth(1)).toHaveText(
      "Inventory & Procurement Management System (IPMS)",
    );
    await expect(analysisHeadings.nth(2)).toHaveText("TaskFlow Seat Wall Upgrade");
    await expect(
      analysisWork.getByRole("heading", {
        level: 3,
        name: "Churn Segmentation with SQL",
      }),
    ).toBeHidden();
    await expect(
      analysisWork.getByRole("heading", {
        level: 3,
        name: "Hospital Appointment Booking Analysis",
      }),
    ).toBeVisible();

    await analysisWork.getByRole("button", { name: "See more" }).click();
    await expect(analysisHeadings).toHaveCount(7);
    await expect(
      analysisWork.getByRole("heading", {
        level: 3,
        name: "Churn Segmentation with SQL",
      }),
    ).toBeVisible();
    await analysisWork.getByRole("button", { name: "Show less" }).click();
    await expect(analysisWork.getByRole("heading", { level: 3 })).toHaveCount(3);
  });

  test("contact section links to email and LinkedIn", async ({ page }) => {
    await page.goto("/#contact");
    const contact = page.locator("#contact");
    await expect(contact.getByRole("link", { name: "Email Me" })).toHaveAttribute(
      "href",
      "mailto:ahadi.nur36@gmail.com",
    );
    await expect(
      contact.getByRole("link", { name: "Message on LinkedIn" }),
    ).toHaveAttribute("href", "https://www.linkedin.com/in/ahadi-nur-m8055aan/");
  });
});

test.describe("project pages", () => {
  test("a case-study page renders", async ({ page }) => {
    await page.goto("/projects/party-location-decision-model");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Party Location");
    await expect(page.getByRole("table")).toBeVisible();
    await expect(page.getByRole("slider")).toBeVisible();
  });

  test("an unknown slug shows the 404 page", async ({ page }) => {
    const response = await page.goto("/projects/does-not-exist");
    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
  });
});
