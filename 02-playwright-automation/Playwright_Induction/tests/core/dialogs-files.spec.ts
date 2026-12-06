import { test, expect } from "@playwright/test";

test("handles a JavaScript alert", async ({ page }) => {
  await page.setContent(`<button id="alert">Show alert</button>
    <script>document.querySelector("#alert").onclick = () => alert("Saved");</script>`);

  page.once("dialog", async (dialog) => {
    expect(dialog.message()).toBe("Saved");
    await dialog.accept();
  });

  await page.getByRole("button", { name: "Show alert" }).click();
});

test("uploads a file using an in-memory buffer", async ({ page }) => {
  await page.setContent(`<input type="file" aria-label="Upload document" />`);

  await page.getByLabel("Upload document").setInputFiles({
    name: "sample.txt",
    mimeType: "text/plain",
    buffer: Buffer.from("Playwright file upload example"),
  });

  await expect(page.getByLabel("Upload document")).toHaveValue(/sample\.txt/);
});

test("captures a browser download", async ({ page }) => {
  await page.setContent(`
    <a download="sample.txt" href="data:text/plain,Playwright%20download">Download file</a>
  `);

  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("link", { name: "Download file" }).click();
  const download = await downloadPromise;

  expect(download.suggestedFilename()).toBe("sample.txt");
});
