# ✈️ BlazeDemo Travel Booking Tests

![Travel Booking Cross-Browser Tests](https://github.com/sumitbiswas13/blazedemo-travel-tests/actions/workflows/tests.yml/badge.svg)

Cross-browser automated test suite for BlazeDemo flight booking — covering full E2E booking journeys across Chrome, Firefox, Safari, and mobile devices.

## 🌐 Browser Coverage

| Browser | Device |
|---------|--------|
| Chrome | Desktop |
| Firefox | Desktop |
| Safari (WebKit) | Desktop |
| Chrome | Pixel 5 (Android) |
| Safari | iPhone 13 (iOS) |

## 🧪 Test Coverage

| File | Tests | Focus |
|------|-------|-------|
| `01-homepage.spec.ts` | 6 | Page load, dropdowns, mobile viewport |
| `02-flight-search.spec.ts` | 6 | Search results, prices, performance |
| `03-booking.spec.ts` | 5 | Form fields, card type, price display |
| `04-e2e.spec.ts` | 4 | Full booking journey, confirmation, alt routes |
| **Per browser** | **21** | |
| **Total (5 browsers)** | **105** | |

## 🏗 Architecture

```
blazedemo-travel-tests/
├── pages/              # Page Object Models
│   ├── HomePage.ts
│   ├── FlightsPage.ts
│   ├── BookingPage.ts
│   └── ConfirmationPage.ts
├── tests/              # Test specs
├── test-data/          # Reusable test data
└── playwright.config.ts
```

## 🛠 Tech Stack

- **Playwright** — cross-browser test runner
- **TypeScript** — strict typing
- **Page Object Model** — maintainable test architecture
- **GitHub Actions** — daily CI/CD across all 5 browsers

## 🚀 Running Locally

```bash
npm install
npx playwright install
npm run test:smoke        # quick smoke run
npm test                  # full suite — all 5 browsers
npm run test:chrome       # Chrome only
npm run test:mobile       # mobile devices only
npm run report            # open HTML report
```

## 📊 Skills Demonstrated

- Cross-browser testing (Chrome, Firefox, Safari)
- Mobile device testing (Android + iOS profiles)
- Page Object Model architecture
- End-to-end booking flow automation
- Performance baseline assertions
- Travel/hospitality domain knowledge
