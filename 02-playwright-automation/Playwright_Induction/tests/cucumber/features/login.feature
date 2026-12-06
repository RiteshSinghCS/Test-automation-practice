Feature: Login form

  Scenario: User submits valid-looking form details
    Given the login form is open
    When the user signs in as "qa.user"
    Then a signed-in confirmation is displayed
