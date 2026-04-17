import { test, expect } from "@playwright/test";

test.describe("ValuStrat Homepage", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("has correct title", async ({ page }) => {
    await expect(page).toHaveTitle(/ValuStrat/);
  });

  test("displays hero section", async ({ page }) => {
    await expect(
      page.getByRole("heading", { name: /AI Engineering/i })
    ).toBeVisible();
  });

  test("displays main navigation", async ({ page }) => {
    await expect(page.getByText("ValuStrat")).toBeVisible();
    await expect(page.getByText("Services")).toBeVisible();
    await expect(page.getByText("About Us")).toBeVisible();
    await expect(page.getByText("Contact Us")).toBeVisible();
  });

  test("mobile menu opens and closes", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    
    // Open mobile menu
    await page.getByRole("button", { name: /open menu/i }).click();
    await expect(page.getByText("Services")).toBeVisible();
    
    // Close mobile menu
    await page.getByRole("button", { name: /close menu/i }).click();
    await expect(page.getByRole("button", { name: /open menu/i })).toBeVisible();
  });

  test("smooth scrolls to section when clicking nav link", async ({ page }) => {
    await page.getByText("Services").click();
    await expect(page.locator("#services")).toBeVisible();
  });

  test("displays capabilities section", async ({ page }) => {
    await expect(
      page.getByRole("heading", { name: /Our Core AI Powers/i })
    ).toBeVisible();
  });

  test("displays Solutions section", async ({ page }) => {
    await expect(
      page.getByRole("heading", { name: /Solutions/i })
    ).toBeVisible();
  });

  test("displays clients marquee section", async ({ page }) => {
    // Clients section has animated logo marquee
    await expect(page.locator(".marquee, .marquee-reverse").first()).toBeVisible();
  });

  test("displays testimonials section", async ({ page }) => {
    await expect(
      page.getByRole("heading", { name: /Client Success Stories/i })
    ).toBeVisible();
  });

  test("testimonial carousel navigation works", async ({ page }) => {
    const nextButton = page.getByRole("button", { name: /next testimonial/i });
    const prevButton = page.getByRole("button", { name: /previous testimonial/i });
    
    await expect(nextButton).toBeVisible();
    await expect(prevButton).toBeVisible();
    
    await nextButton.click();
    await prevButton.click();
  });

  test("displays case studies section", async ({ page }) => {
    await expect(
      page.getByRole("heading", { name: /Success Stories/i })
    ).toBeVisible();
  });

  test("case studies carousel navigation works", async ({ page }) => {
    const nextButton = page.getByRole("button", { name: /next case study/i });
    const prevButton = page.getByRole("button", { name: /previous case study/i });
    
    await expect(nextButton).toBeVisible();
    await expect(prevButton).toBeVisible();
  });

  test("displays services section", async ({ page }) => {
    await expect(
      page.getByRole("heading", { name: /Technology Services/i })
    ).toBeVisible();
  });

  test("service accordion expands and collapses", async ({ page }) => {
    const serviceButtons = page.getByRole("button", { name: /Data Engineering|Cloud Consulting|Web and Mobile|Quality Assurance|Salesforce|ServiceNow/i });
    const firstService = serviceButtons.first();
    
    await firstService.click();
    await expect(page.getByText(/Create scalable data pipelines/i)).toBeVisible();
    
    // Click again to collapse
    await firstService.click();
  });

  test("displays contact form", async ({ page }) => {
    await expect(
      page.getByRole("heading", { name: /Schedule a Consultation/i })
    ).toBeVisible();
    await expect(page.getByLabel("Name *")).toBeVisible();
    await expect(page.getByLabel("Email *")).toBeVisible();
    await expect(page.getByLabel("Subject *")).toBeVisible();
    await expect(page.getByLabel("Message *")).toBeVisible();
  });

  test("contact form validation", async ({ page }) => {
    // Try to submit empty form
    await page.getByRole("button", { name: /send message/i }).click();
    
    await expect(page.getByText(/name must be at least 2 characters/i)).toBeVisible();
    await expect(page.getByText(/valid email/i)).toBeVisible();
  });

  test("contact form successful submission", async ({ page }) => {
    await page.getByLabel("Name *").fill("John Doe");
    await page.getByLabel("Email *").fill("john@example.com");
    await page.getByLabel("Company").fill("Test Corp");
    await page.getByLabel("Subject *").fill("Project Inquiry");
    await page.getByLabel("Message *").fill("I would like to discuss a project with your team.");
    
    await page.getByRole("button", { name: /send message/i }).click();
    
    await expect(page.getByText(/thank you/i)).toBeVisible({ timeout: 5000 });
  });

  test("displays footer", async ({ page }) => {
    await expect(page.getByAltText(/ValuStrat Logo/i)).toBeVisible();
    await expect(page.getByText(/dependable AI infrastructure/i)).toBeVisible();
  });


  test("has proper meta tags", async ({ page }) => {
    const description = page.locator('meta[name="description"]');
    await expect(description).toHaveAttribute("content", expect.stringContaining("ValuStrat"));
    
    const ogTitle = page.locator('meta[property="og:title"]');
    await expect(ogTitle).toHaveAttribute("content", expect.stringContaining("ValuStrat"));
  });
});
