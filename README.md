# FirstBank Digital Account Maintenance Portal

A responsive React web portal that lets customers update or change details on their bank account online. It is built screen-for-screen from the Figma design and covers all nine services on the landing page.

## Features
- 9 self-service journeys: Account Conversion/Migration, Account Upgrade, Address Update, Date of Birth Update, Dormant Account Reactivation, Email Update, Identity Document Update, Phone Number Update, BVN Update
- Consistent flow: Requirements, Personal Data Consent, Account number + OTP, Service form, Terms & Conditions, Success/Failure result
- Real routes with route guards (cannot skip consent or OTP), 404 page, working Back button and deep links
- Form validation (NIN, ID number formats per document type, email, phone, date of birth, file type and size) with inline errors
- Drag-and-drop uploads (PDF/JPG, max 10MB), ID upload guidance carousel, selfie capture for facial biometrics
- Failure handling: OTP validation failed, BVN linkage failed, update request failed, each with retry/cancel
- Responsive layout (desktop to mobile) and accessible markup (labels, role=alert errors, focus-managed dialogs)

## Tech stack
React 18, React Router 6, Vite 5, plain CSS. No UI library, so the bundle stays small (about 58 KB gzipped for the main chunk).

## Getting started

Requirements: Node.js 18+ (tested on 22) and npm.

    npm install
    npm run dev        # http://localhost:5173
    npm run build      # production build in dist/
    npm run preview    # serve the production build locally

## Run with Docker

The Dockerfile is multi-stage: stage 1 (`node:22-alpine`) installs dependencies and builds the app, stage 2 (`nginx:1.27-alpine`) serves only the built files. The final image contains no Node or source code.

    docker build -t firstbank-portal .
    docker run -p 8080:80 firstbank-portal      # http://localhost:8080

or with Compose:

    docker compose up --build

`nginx.conf` falls back to `index.html`, so deep links such as `/address-update/form` work after a refresh. Hashed assets are cached for a year, `index.html` is never cached.

## Routes

| Path | Screen |
|---|---|
| `/` | Landing page (service cards, search) |
| `/:service` | Redirects to the first step of that service |
| `/:service/requirements` | Requirements (Conversion, Dormant, Upgrade, BVN) |
| `/:service/consent` | Personal Data Processing Consent |
| `/:service/verify` | Account number + OTP |
| `/:service/form` | Service form |
| `/:service/terms` | Terms & Conditions |

Service slugs: `account-conversion`, `account-upgrade`, `address-update`, `date-of-birth-update`, `dormant-account-reactivation`, `email-update`, `identity-document-update`, `phone-number-update`, `bvn-update`.

## Project structure

    src/
      config/services.js        per-service requirements + form fields (single source of truth)
      context/FlowContext.jsx   session state: account, consent, verification, form data per service
      pages/                    Landing, Intro, Consent, Verify, ServiceForm, Terms, NotFound
      components/               Layout, Page, Field, OtpInput, InlineOtp, Upload, Modal, IdGuide
      utils/validators.js       one validation rule per field type
      services/api.js           mock API layer
    public/                     logo, card icons, Fibani avatar, SPA redirect rules
    Dockerfile, nginx.conf, docker-compose.yml

## Design decisions
- **Config-driven forms:** every journey is described in `services.js` and rendered by one `ServiceForm` component. Adding a service means adding one config entry, not a new page.
- **Flow state in context:** form data is stored per service, so going to the Terms page and back, or pressing Back, never loses input.
- **Route guards:** `/form` and `/terms` redirect to `/verify` until OTP passes, `/verify` redirects until consent is accepted.
- **Code splitting:** each page after the landing page is lazy-loaded.
- **API boundary:** all network calls live in `services/api.js`, so replacing the mocks with real endpoints does not touch the UI.

## Demo rules (mock API)

| Scenario | How to trigger |
|---|---|
| Valid OTP | `123456` (any other code shows "OTP Validation Failed") |
| BVN linkage failure | Account number ending in `0000` |
| Update request failure | Account number ending in `9999` |

## Assumptions and limitations
- The API is mocked and no data leaves the browser. The BVN and account holder name are mock values.
- Some small text in the Figma exports was hard to read, so a few labels, dropdown options and the Yes/No question on the Conversion/Dormant requirements screen are best guesses.
- Uploaded files are held in memory only.

## Next steps
Connect real endpoints (OTP, BVN/NIN lookup, file upload with pre-signed URLs), add unit tests for the validators (Vitest) and end-to-end tests (Playwright), and add session timeout and CAPTCHA.
