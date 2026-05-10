Feature: Login Feature

    Scenario Outline: Login test with multiple users
        Given user is on login page
        When user enters username "<username>" and password "<password>"
        Then user should see results "<result>"

        Examples: Example name
            | username | password | result  |
            | Admin    | admin123 | success |
            | wrong    | wrong    | error   |


Scenario: Login test with multiple users data driven
        Given user is on login page
        When user logs in with testdata
        Then user should see results "<result>"      