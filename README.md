# Parabank Playwright Mini Project

This repository contains a UI automation mini-project targeting the [ParaBank demo website](https://parabank.parasoft.com/parabank/index.htm). It features robust end-to-end automation, validating visual elements, registrations, data-driven forms, and negative edge-cases for user authentication.

The framework leverages a modern automation architecture that gives you the flexibility to run traditional native Playwright test files or a **Behavior-Driven Development (BDD)** workflow via `playwright-bdd`.

---

## 🛠️ Prerequisites & Installation

Before getting started, make sure you have [Node.js](https://nodejs.org/) installed on your machine.

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/PranavJSX/Parabank_playwright_mini_project.git](https://github.com/PranavJSX/Parabank_playwright_mini_project.git)
   Navigate into the project directory:
   ```

Bash

`cd Parabank_playwright_mini_project`
Install the dependencies:

Bash

`npm install`
`Install Playwright browsers:`

Bash
npx playwright install
🚀 Running the Tests
Because this framework uses playwright-bdd, you have two options for executing tests depending on whether you want to run Gherkin features or native script specs.

Option 1: Running BDD Tests (Gherkin Features)
Before Playwright can execute Gherkin files, the framework needs to parse them and map them to your step definitions.

Generate the dynamic Playwright spec wrappers from your .feature files:

Bash
`npx bddgen`
Execute the generated features:

Bash
`npx playwright test`
Option 2: Running Native Playwright Specs Directly
If you want to bypass the Gherkin layer and quickly run your traditional, purely programmatic test files directly:

Bash
`npx playwright test tests/UI/loginPage.test.spec.ts`

📂 Project Architecture

```

Parabank_playwright_mini_project/
├── .features-gen/ # Auto-generated code scripts produced by 'npx bddgen' (Git-ignored)
├── features/ # Human-readable Gherkin business specifications
│ └── login.feature
├── page-objects/ # Page Object Model (POM) design pattern layer
│ ├── poms/
│ │ ├── base.ts
│ │ └── login.page.ts
│ └── fixtures.ts # Custom Playwright fixtures injecting POM instances directly into tests
├── steps/ # Step definition bindings connecting Gherkin to POM actions
│ └── steps-login.ts
└── tests/ # Traditional programmatic Playwright test suites
└── UI/
└── loginPage.test.spec.ts
```

⚙️ Tech Stack & Tooling
Automation Engine: Playwright Test

BDD Wrapper: playwright-bdd

Language: TypeScript

Design Patterns: Page Object Model (POM) alongside dependency-injecting Custom Fixtures

## Proof of Execution:

### CLI Screenshot

![alt text](image.png)

### Playwright report screenshot

![alt text](image-1.png)
![alt text](image-2.png)
