# Practice Exercise 1 — Login form

Complete this exercise independently before looking at the POM example.

## Task

Create a Playwright test for a login form that contains:
- Username textbox
- Password textbox
- Remember me checkbox
- Sign in button
- A status message after submission

## Requirements

1. Use `getByLabel()` for the username and password fields.
2. Fill both fields with test values.
3. Check the Remember me checkbox.
4. Click Sign in.
5. Assert that the success message is visible using a web-first assertion.
6. Do not use XPath or fixed waits.
7. Keep the test independent and runnable with `npx playwright test`.

## Expected result

The test passes and verifies a visible message such as `Signed in successfully`.

## Self-review

- [ ] Locators are user-facing and readable.
- [ ] Every Playwright action is awaited.
- [ ] Assertions use `expect(locator)...`.
- [ ] No fixed timeout is used.
- [ ] The test does not depend on another test.
