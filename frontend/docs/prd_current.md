# Product Requirements Document — Current Frontend

**Reverse-engineered from the checked-in frontend source; not a target-state specification.**  
**Reviewed:** 2026-11-28  
**Evidence rule:** Statements below describe code and visible behavior. Text shown in the UI is treated as copy, not proof that the described service exists. “Complete” means the client-side interaction itself is implemented; it does not imply a production backend.

## 1. Project Overview

Mata Sangeeta Vidyalaya is presented as a Carnatic music academy website. It combines public information about the academy, workshops and competitions with student-facing sign-up/registration/payment screens and an administrator-looking dashboard/event editor. The public catalogues and much of the admin data are embedded in the frontend; the account, support, event-publishing and payment flows currently simulate success in the browser rather than sending data to a backend. The application is a React single-page app served with Vite and client-side routes. ([App.jsx](../src/App.jsx), [workshopsData.js](../src/data/workshopsData.js), [AdminDashboard.jsx](../src/pages/AdminDashboard.jsx), [SignUp.jsx](../src/pages/SignUp.jsx), [SecureCheckout.jsx](../src/pages/SecureCheckout.jsx))

### Stack and key libraries

Versions/ranges below are those declared in [package.json](../package.json); the lockfile records the same declared ranges. ([package-lock.json](../package-lock.json))

| Area | Package | Declared version |
|---|---|---:|
| UI | `react` | `^19.2.7` |
| DOM renderer | `react-dom` | `^19.2.7` |
| Routing | `react-router-dom` | `^7.18.1` |
| CSS | `tailwindcss` | `^4.3.2` |
| Vite integration | `@tailwindcss/vite` | `^4.3.2` |
| Build/dev server | `vite` | `^8.1.1` |
| React Vite plugin | `@vitejs/plugin-react` | `^6.0.3` |
| Linting | `eslint` | `^10.6.0` |
| Lint plugins | `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh` | `^7.1.1`, `^0.5.3` |

### Main folders

| Folder | Purpose |
|---|---|
| [`src/pages/`](../src/pages/) | Route screens, including public pages, account/payment mockups and admin screens. |
| [`src/components/`](../src/components/) | Shared site header, footer and scroll-to-top behavior. |
| [`src/data/`](../src/data/) | Static workshop records and the workshop lookup helper. |
| [`src/assets/`](../src/assets/) | Local image/vector assets; the visible app also references many remote images. |
| [`public/`](../public/) | Static files served from the site root, including the favicon and icon SVG. |
| [`dist/`](../dist/) | Vite build output currently present in the frontend directory; not the source of the routed UI. |
| [`docs/`](./) | This reverse-engineered PRD. |

The app bootstrap is in [main.jsx](../src/main.jsx); Vite config is in [vite.config.js](../vite.config.js), and SPA fallback rewrites are configured in [vercel.json](../vercel.json).

## 2. User Roles and Access

| Role represented in UI | What the code shows | Actual access behavior |
|---|---|---|
| Guest/public visitor | Navigation to home, about, competitions, workshops, gallery and legal/support; registration and login links. ([Header.jsx](../src/components/Header.jsx), [App.jsx](../src/App.jsx)) | These routes are public. |
| Student | Student sign-in fields, account registration fields, and enrollment/payment screens. ([Login.jsx](../src/pages/Login.jsx), [SignUp.jsx](../src/pages/SignUp.jsx), [Registration.jsx](../src/pages/Registration.jsx)) | No account/session is established. Submitting the student login form navigates to `/` regardless of credentials. |
| Administrator | Login tab, admin dashboard, and event editor screens. ([Login.jsx](../src/pages/Login.jsx), [AdminDashboard.jsx](../src/pages/AdminDashboard.jsx), [AdminEvents.jsx](../src/pages/AdminEvents.jsx)) | No authentication or authorization check is present. The admin routes can be opened directly, and submitting the admin login form navigates to `/admin` regardless of entered credentials. |

There is no route guard, role state, persisted session, or logout operation; the dashboard’s “Logout” action only navigates to `/login`. `App.jsx` hides the public header/footer for paths beginning `/admin`, but this is presentation logic rather than access control. ([App.jsx](../src/App.jsx), [Login.jsx](../src/pages/Login.jsx), [AdminDashboard.jsx](../src/pages/AdminDashboard.jsx))

## 3. Pages and Routes

`Header`, `Footer`, and `ScrollToTop` are composed globally by `AppContent`. The header and footer are omitted on paths beginning `/admin`; `ScrollToTop` runs for all registered routes. No route below calls a backend API. ([App.jsx](../src/App.jsx), [Header.jsx](../src/components/Header.jsx), [Footer.jsx](../src/components/Footer.jsx), [ScrollToTop.jsx](../src/components/ScrollToTop.jsx))

| Route | File / purpose and user actions | Components/UI used | Notable UI/data | API calls |
|---|---|---|---|---|
| `/` | [Home.jsx](../src/pages/Home.jsx) — academy landing page; links to workshops, registration and competition details; testimonial carousel can be scrolled with buttons/drag; “Contact Us” scrolls to the footer. | Global `Header`, `Footer`, `ScrollToTop`; inline hero, guru cards, testimonial carousel and event sections. | Remote imagery and static copy. | None |
| `/login` | [Login.jsx](../src/pages/Login.jsx) — student/admin tabbed sign-in mockup. | Global shell; inline tab buttons and two forms. | Role choice is local state only. | None |
| `/signup`, `/register` | [SignUp.jsx](../src/pages/SignUp.jsx) — student account form. `/register?workshop=...` can prefill discipline/mode from the local workshop record. | Global shell; inline sign-up form and password visibility button. | Local workshop data may be used for defaults. | None |
| `/event-register`, `/workshop-register` | [Registration.jsx](../src/pages/Registration.jsx) — generic participant/music details form, optionally showing workshop details when a `workshop` query parameter exists; submit goes to checkout. | Global shell; inline event summary, participant form and consent/submit section. | Both paths use the same component, not event-specific forms. | None |
| `/registration-success` | [RegistrationSuccess.jsx](../src/pages/RegistrationSuccess.jsx) — static success confirmation. | Global shell; inline confirmation card and navigation links. | Hardcoded registration ID/event and claimed email confirmation. | None |
| `/competitions` | [Competitions.jsx](../src/pages/Competitions.jsx) — browse a fixed competition catalogue; filter by status/category/mode/date, sort, toggle local favorites, copy a share URL, clear filters and show results. | Global shell; inline filter controls, competition cards, toast and empty state. | Six records are declared in the page; detail links all use the same route. | None |
| `/competition-details` | [CompetitionDetails.jsx](../src/pages/CompetitionDetails.jsx) — details for one hardcoded “Classroom Series with T.M. Krishna” workshop-like event. | Global shell; inline hero, detail/eligibility sections and enrollment links. | Static event text; no route parameter or selected competition is read. | None |
| `/workshops` | [Workshops.jsx](../src/pages/Workshops.jsx) — feature a workshop; search local records and filter by category/status/mode; open details or register. | Global shell; inline featured-workshop panel, search/filter controls, workshop cards and empty state. | Reads four static workshop records. | None |
| `/workshop-details`, `/workshop-details/:id` | [WorkshopDetails.jsx](../src/pages/WorkshopDetails.jsx) — workshop overview, compositions, curriculum, eligibility, schedule, instructor, deliverables, fee and venue; links to register or related workshops. | Global shell; inline detail sections, sticky enrollment card and related-workshop links. | Reads the local workshop catalogue. The no-ID route defaults to the first record; an unknown ID also resolves to the first record through the lookup helper. | None |
| `/checkout` | [SecureCheckout.jsx](../src/pages/SecureCheckout.jsx) — static order summary and card-entry mockup; “Pay” leads to the success page after a timeout. | Global shell; inline order summary, card-entry form and payment CTA. | Fixed workshop name and ₹2,000 total; no payment method selector is wired. | None |
| `/swaralaya-competitions` | [SwaralayaCompetitions.jsx](../src/pages/SwaralayaCompetitions.jsx) — static featured competition and competition cards. Search and status controls are displayed but are not connected to state/filtering. | Global shell; inline featured card, search/status controls and event cards. | Hardcoded content and links to generic registration/details. | None |
| `/gallery` | [Gallery.jsx](../src/pages/Gallery.jsx) — static image gallery filtered by category. | Global shell; inline category buttons, image grid and empty state. | Six embedded gallery records; empty-state component exists but the fixed category set has content. | None |
| `/about` | [AboutUs.jsx](../src/pages/AboutUs.jsx) — academy story, mission, values and faculty. | Global shell; inline hero, story/mission panel, values cards and faculty cards. | Static page content and remote image URLs. | None |
| `/legal` | [LegalSupport.jsx](../src/pages/LegalSupport.jsx) — terms, privacy, FAQs and support tabs. `?tab=terms|privacy|support|faqs` selects the tab. | Global shell; inline tab navigation, policy/FAQ content and support form. | Support form only changes local UI state. | None |
| `/admin`, `/admin/events`, `/admin/create-competition`, `/admin/workshops` | [AdminEvents.jsx](../src/pages/AdminEvents.jsx) — the same event-builder screen is rendered for all four paths. | Admin-only shell; inline sidebar/top bar, multi-section event builder, image preview, Google Form link, template preview and toast. | Draft and publish controls are local/demo behavior. | None |
| `/admin/dashboard` | [AdminDashboard.jsx](../src/pages/AdminDashboard.jsx) — admin overview, alerts, KPI cards and recent enrollments; filters enrollment rows and toggles their visible count. | Admin-only shell; inline sidebar/top bar, alert cards, KPI cards, enrollment filter/table and toast. | All displayed metrics/enrollments are hardcoded. | None |
| `*` (unmatched paths) | [NotFound.jsx](../src/pages/NotFound.jsx) — displays a 404 message and link back to `/`. | Public `Header` and `Footer`; inline not-found message and home link. | Unknown `/admin/...` paths also receive the public shell; only registered admin paths hide it. | None |

**Route gaps:** There is no `/activities` route. The success-page dashboard-style action currently links to `/` because no student dashboard route is registered. ([App.jsx](../src/App.jsx), [RegistrationSuccess.jsx](../src/pages/RegistrationSuccess.jsx))

## 4. Features List

Status definitions: **Complete** = the described local UI behavior is implemented; **Partial** = a visible flow exists but important persistence/service behavior is absent; **Placeholder** = mostly static content or simulated feedback; **Broken** = the visible action cannot reach its apparent destination or is routed to a different generic screen.

| Feature | What is actually implemented | Files | Status |
|---|---|---|---|
| Public site navigation | Desktop/mobile navigation, active-link styling, public footer links and admin-specific header/footer suppression. | [App.jsx](../src/App.jsx), [Header.jsx](../src/components/Header.jsx), [Footer.jsx](../src/components/Footer.jsx) | Complete (client-side navigation) |
| Academy landing/about pages | Static academy copy, guru/faculty profiles, values, images, testimonials and event previews. | [Home.jsx](../src/pages/Home.jsx), [AboutUs.jsx](../src/pages/AboutUs.jsx) | Placeholder (content presentation; no CMS/data source) |
| Workshop catalogue and discovery | Four local workshop records, featured item, text search, category/status and mode filters, empty state, detail and signup links. | [Workshops.jsx](../src/pages/Workshops.jsx), [workshopsData.js](../src/data/workshopsData.js) | Complete (local data only) |
| Workshop details | Local record lookup and display of program details, schedule, curriculum, eligibility and instructor information; related workshops. | [WorkshopDetails.jsx](../src/pages/WorkshopDetails.jsx), [workshopsData.js](../src/data/workshopsData.js) | Complete (local data only; invalid IDs silently show first item) |
| Competition catalogue | Six hardcoded competitions; filters, sorting, empty state, favorites and share affordance. | [Competitions.jsx](../src/pages/Competitions.jsx) | Partial (favorites are not persisted; share fallback reports copied without proving a copy; detail URL is not item-specific) |
| Competition detail and Swaralaya landing | Static detail and featured-event screens with navigation links. | [CompetitionDetails.jsx](../src/pages/CompetitionDetails.jsx), [SwaralayaCompetitions.jsx](../src/pages/SwaralayaCompetitions.jsx) | Placeholder; Swaralaya search/status controls are inert |
| Gallery | Local image cards and working category filter. | [Gallery.jsx](../src/pages/Gallery.jsx) | Complete (static content; no image detail/lightbox flow) |
| Student sign-up | Client-side required-field, 6-character password, password-match and agreement checks; 600 ms delay then success route. | [SignUp.jsx](../src/pages/SignUp.jsx) | Partial (no account API or persistence) |
| Login | Student/admin tabbed fields and unconditional role-dependent navigation. | [Login.jsx](../src/pages/Login.jsx) | Placeholder (no credential verification/session) |
| Event/workshop participant registration | Required browser fields and event summary; submit navigates to checkout. | [Registration.jsx](../src/pages/Registration.jsx) | Partial (form values are not collected or submitted; upload is not implemented) |
| Checkout/payment | Card fields and a Pay button; a timeout leads to success. | [SecureCheckout.jsx](../src/pages/SecureCheckout.jsx) | Placeholder (no payment processor, validation or transaction result) |
| Registration confirmation | Confirmation screen with ID, event and email-notice copy. | [RegistrationSuccess.jsx](../src/pages/RegistrationSuccess.jsx) | Placeholder (values are static; dashboard link is broken) |
| Admin dashboard | Static stats/alerts/enrollments, local enrollment filter/show-more, toast feedback and navigation. | [AdminDashboard.jsx](../src/pages/AdminDashboard.jsx) | Partial (no live data, CSV export, student/settings modules or real notifications) |
| Admin event/workshop authoring | Event builder supports local field state, image preview, Google Form link test, preview, draft/publish toast. Separate workshop and competition builders also exist. | [AdminEvents.jsx](../src/pages/AdminEvents.jsx), [AdminWorkshops.jsx](../src/pages/AdminWorkshops.jsx), [AdminCompetition.jsx](../src/pages/AdminCompetition.jsx) | Partial/demo; the separate competition/workshop builder files are not routed |
| Legal and support | Static terms/privacy/FAQ tabs; required support fields and local “received” message. | [LegalSupport.jsx](../src/pages/LegalSupport.jsx) | Partial (support is not delivered anywhere) |
| Footer newsletter | Email input and arrow button are displayed. | [Footer.jsx](../src/components/Footer.jsx) | Placeholder (not a form and has no submit handler) |

## 5. Component Inventory

The only shared components under `src/components` are the following; page-specific cards, tables, dialogs and form sections are inline in their page files rather than exported reusable components. ([src/components/](../src/components/), [src/pages/](../src/pages/))

| Component | Props | Use |
|---|---|---|
| `Header` | None | Added on all non-admin routes by `AppContent`; contains desktop links and a local-state mobile drawer. ([Header.jsx](../src/components/Header.jsx), [App.jsx](../src/App.jsx)) |
| `Footer` | None | Added on all non-admin routes by `AppContent`; contains quick links, legal links and an inactive newsletter field. ([Footer.jsx](../src/components/Footer.jsx), [App.jsx](../src/App.jsx)) |
| `ScrollToTop` | None | Added globally; scrolls to top when pathname or query string changes. ([ScrollToTop.jsx](../src/components/ScrollToTop.jsx), [App.jsx](../src/App.jsx)) |

**Duplicated/near-duplicate UI:** `AdminEvents.jsx`, `AdminCompetition.jsx` and `AdminWorkshops.jsx` each implement extensive admin-side creation screens with overlapping sidebar, toast, image upload/preview, draft/publish and template-selection patterns. Only `AdminEvents` is routed from `App.jsx`; the other two are not imported by the router. ([AdminEvents.jsx](../src/pages/AdminEvents.jsx), [AdminCompetition.jsx](../src/pages/AdminCompetition.jsx), [AdminWorkshops.jsx](../src/pages/AdminWorkshops.jsx), [App.jsx](../src/App.jsx))

## 6. State Management and Data Flow

- There is no Redux, Zustand, Context provider, shared store, or service/repository layer in the frontend source inventory. State is component-local via React `useState`, `useRef` and derived calculations. ([src/](../src/), [Competitions.jsx](../src/pages/Competitions.jsx), [SignUp.jsx](../src/pages/SignUp.jsx), [AdminDashboard.jsx](../src/pages/AdminDashboard.jsx))
- Router state and query parameters are read through React Router hooks. Workshop lists/details/signup read from the static `workshops` array; competition, gallery, dashboard, policies and most home content are inline constants. ([App.jsx](../src/App.jsx), [workshopsData.js](../src/data/workshopsData.js), [WorkshopDetails.jsx](../src/pages/WorkshopDetails.jsx), [LegalSupport.jsx](../src/pages/LegalSupport.jsx))
- The form controls generally update local component state only when explicitly wired. Registration form fields are not captured by state; sign-up data is checked locally but discarded before navigation. ([Registration.jsx](../src/pages/Registration.jsx), [SignUp.jsx](../src/pages/SignUp.jsx))
- Nothing in the visible flows is saved to local storage, session storage or a remote store. Navigation carries a workshop ID in the query string, but there is no user/session model. ([App.jsx](../src/App.jsx), [SignUp.jsx](../src/pages/SignUp.jsx), [Registration.jsx](../src/pages/Registration.jsx))

## 7. API Integration

### Backend endpoints

No backend API endpoint calls were found in the frontend source. There are no `fetch`, Axios, XHR, or dedicated API/service modules in the inspected source tree, and no backend base URL or API environment variable is used. Therefore there are no method, request payload or response contracts to report. ([src/](../src/), [package.json](../package.json))

| Method | URL | Request payload | Expected response | Caller |
|---|---|---|---|---|
| — | **No backend endpoint calls found** | — | — | — |

### API-like interactions that are actually local or mocked

| Screen / action | Current behavior | Evidence |
|---|---|---|
| Login | Prevents normal form submission and navigates to `/admin` or `/` according to the selected tab; credentials are not checked. | [Login.jsx](../src/pages/Login.jsx) |
| Sign-up | Performs local validation, waits 600 ms and navigates to the static success route. | [SignUp.jsx](../src/pages/SignUp.jsx) |
| Registration | Required browser fields are shown, but submit only navigates to checkout. | [Registration.jsx](../src/pages/Registration.jsx) |
| Payment | “Pay” submits the local form and navigates to success after one second; it does not invoke Razorpay or another gateway. | [SecureCheckout.jsx](../src/pages/SecureCheckout.jsx) |
| Admin save/publish | Updates local time/label and toast; no record is created or persisted. | [AdminEvents.jsx](../src/pages/AdminEvents.jsx), [AdminCompetition.jsx](../src/pages/AdminCompetition.jsx), [AdminWorkshops.jsx](../src/pages/AdminWorkshops.jsx) |
| Support | Shows local submitted feedback and clears the local fields; no message is sent. | [LegalSupport.jsx](../src/pages/LegalSupport.jsx) |
| Dashboard export | Shows “Exported academy digest CSV” toast; no file export is implemented. | [AdminDashboard.jsx](../src/pages/AdminDashboard.jsx) |
| External resources | Remote Google-hosted/Unsplash images, Google Fonts, a Dicebear mask URL and a Transparent Textures background are assets, not application API integrations. Admin event builders can open a user-entered Google Form URL in another tab. | [index.html](../index.html), [index.css](../src/index.css), [AdminEvents.jsx](../src/pages/AdminEvents.jsx), [AdminCompetition.jsx](../src/pages/AdminCompetition.jsx) |

## 8. Forms and Validation

| Form | Fields | Validation and submit behavior |
|---|---|---|
| Student login | Student ID/email, password, Remember Me checkbox. | No `required` checks or credential validation; submit always navigates to `/`. ([Login.jsx](../src/pages/Login.jsx)) |
| Administrator login | Email, password, secure key. | Email input receives browser email-format behavior; fields are not required and values are not checked. Submit always navigates to `/admin`. ([Login.jsx](../src/pages/Login.jsx)) |
| Student sign-up | Full name, email, phone, password, confirm password, discipline, skill level, mode, code-of-conduct checkbox. | Name/email/phone/password/confirmation/agreement are required; browser validates email format; JS checks nonempty values, password length ≥6, matching passwords and agreement. After 600 ms, the form navigates to `/registration-success`; no values are sent or stored. ([SignUp.jsx](../src/pages/SignUp.jsx)) |
| Event/workshop registration | Full name, email, mobile, age, city, category, genre, years of experience, performance title, video file, notes, terms checkbox. | Name/email/mobile/category/terms are marked required; browser checks email format. Submit navigates to `/checkout` with the workshop query if present. Fields are not collected; the video input has no upload handler or configured accept/size enforcement. ([Registration.jsx](../src/pages/Registration.jsx)) |
| Card checkout | Card number, expiry, CVV, cardholder name, save-card checkbox. | No required, format, expiry or card checks. Pay programmatically submits the form and routes to success after a timeout. Payment tabs are not wired and the state is initialized to `cards`. ([SecureCheckout.jsx](../src/pages/SecureCheckout.jsx)) |
| Contact support | Name, email, topic, message. | Name/email/message use browser-required validation; email is `type=email`. Submit displays local confirmation and resets fields. ([LegalSupport.jsx](../src/pages/LegalSupport.jsx)) |
| Admin event creation | Event type/name/category/description, banner image, date/time/deadline, venue, participation/age/fees/capacity/prizes, workshop/concert details, external Google Form URL, template. | No enclosing form or comprehensive validation; publish checks event name and some “custom” text fields only. Save/publish change local feedback/time, not an event record. ([AdminEvents.jsx](../src/pages/AdminEvents.jsx)) |
| Admin workshop creation (unrouted) | Activity type/name/tagline/organizer/description, schedule/location, audience/fee, workshop objectives, registration form fields, image and template. | The form requires an activity name in the publish handler; save/publish only update local labels/toasts. ([AdminWorkshops.jsx](../src/pages/AdminWorkshops.jsx)) |
| Footer newsletter | Email address. | `type=email` input only; no form, required attribute or submit action. The copyright year is generated from the current date. ([Footer.jsx](../src/components/Footer.jsx)) |

## 9. Styling and UI System

- Styling is primarily Tailwind utility classes, with Tailwind v4 loaded through the Vite plugin. `src/App.css` only imports Tailwind; theme variables and global utility classes are in `src/index.css`. ([package.json](../package.json), [vite.config.js](../vite.config.js), [App.css](../src/App.css), [index.css](../src/index.css))
- `index.css` defines typography, color, radius, spacing and text-size theme variables. The shared typefaces are Playfair Display and Inter; Material Symbols are loaded from Google Fonts in the HTML entrypoint. ([index.css](../src/index.css), [index.html](../index.html))
- Responsive layouts use Tailwind breakpoints (for example `sm:`, `md:` and `lg:`), including the header drawer and admin sidebar. ([Header.jsx](../src/components/Header.jsx), [AdminDashboard.jsx](../src/pages/AdminDashboard.jsx), [Workshops.jsx](../src/pages/Workshops.jsx))
- Styling is inconsistent across the app: theme tokens coexist with many literal hex colors, inline styles, per-page `<style>` blocks, different typography/class naming, direct DOM class mutation for animations, and external image assets. ([index.css](../src/index.css), [SignUp.jsx](../src/pages/SignUp.jsx), [SecureCheckout.jsx](../src/pages/SecureCheckout.jsx), [WorkshopDetails.jsx](../src/pages/WorkshopDetails.jsx), [SwaralayaCompetitions.jsx](../src/pages/SwaralayaCompetitions.jsx))
- Several animation effects depend on `IntersectionObserver`; Home contains an empty `useEffect` with a comment that scroll animations were disabled. ([AboutUs.jsx](../src/pages/AboutUs.jsx), [Workshops.jsx](../src/pages/Workshops.jsx), [Home.jsx](../src/pages/Home.jsx))

## 10. Environment and Config

| Item | Current state |
|---|---|
| Environment variables | No frontend `.env*` file or `import.meta.env`/`process.env` use was found. Values such as dates, prices and content are hardcoded. ([src/](../src/), [package.json](../package.json)) |
| Development | `npm run dev` starts Vite. ([package.json](../package.json)) |
| Production build | `npm run build` runs `vite build`. ([package.json](../package.json)) |
| Preview | `npm run preview` runs Vite preview. ([package.json](../package.json)) |
| Lint | `npm run lint` runs `eslint .`. ([package.json](../package.json)) |
| Tests | No test script is defined in `package.json`; no frontend test/spec files were present in the inspected source inventory. ([package.json](../package.json), [src/](../src/)) |
| Hosting/routing | `vercel.json` rewrites all requests to `/index.html` for SPA routing. ([vercel.json](../vercel.json)) |
| External services/assets | Google Fonts and remote image/texture URLs are embedded in UI source; no authentication, payment or data service SDK is configured. ([index.html](../index.html), [Home.jsx](../src/pages/Home.jsx), [workshopsData.js](../src/data/workshopsData.js), [SecureCheckout.jsx](../src/pages/SecureCheckout.jsx)) |

## 11. Problems and Technical Debt

### Functional gaps

- **No real account lifecycle:** login does not authenticate, signup discards its form data, and there is no session, password reset, account profile or student dashboard route. The visible “Forgot Password?” and “Contact Office” links point to `#`. ([Login.jsx](../src/pages/Login.jsx), [SignUp.jsx](../src/pages/SignUp.jsx), [App.jsx](../src/App.jsx))
- **No real registration/payment:** participant details are not read by submit code; checkout is fixed at ₹2,000, accepts no validated payment data, and always redirects to success. Success ID/event/email text is hardcoded. ([Registration.jsx](../src/pages/Registration.jsx), [SecureCheckout.jsx](../src/pages/SecureCheckout.jsx), [RegistrationSuccess.jsx](../src/pages/RegistrationSuccess.jsx))
- **Admin authoring is not durable:** draft/publish, upload and export affordances do not create or persist data; dashboard counts/enrollments are static. ([AdminEvents.jsx](../src/pages/AdminEvents.jsx), [AdminDashboard.jsx](../src/pages/AdminDashboard.jsx))
- **Route and destination mismatches:** `/activities` is not routed; `/admin/create-competition` and `/admin/workshops` render `AdminEvents` rather than their separately implemented files. ([App.jsx](../src/App.jsx), [AdminCompetition.jsx](../src/pages/AdminCompetition.jsx), [AdminWorkshops.jsx](../src/pages/AdminWorkshops.jsx))
- **Generic competition detail:** list rows and homepage cards navigate to one static `/competition-details` screen without selecting the clicked competition. Share also builds the same generic URL for every record. ([Competitions.jsx](../src/pages/Competitions.jsx), [CompetitionDetails.jsx](../src/pages/CompetitionDetails.jsx), [Home.jsx](../src/pages/Home.jsx))
- **Inactive controls:** the Swaralaya search/status pills have no handlers; the checkout’s `activeTab` has no setter or visible selector; dashboard search/alert actions are mostly visual/toast-only; newsletter has no submit behavior. ([SwaralayaCompetitions.jsx](../src/pages/SwaralayaCompetitions.jsx), [SecureCheckout.jsx](../src/pages/SecureCheckout.jsx), [AdminDashboard.jsx](../src/pages/AdminDashboard.jsx), [Footer.jsx](../src/components/Footer.jsx))
- **Mixed content and dates:** fixed records span 2026 dates, while statuses are literal strings rather than calculated from the current date; the footer copyright remains 2024. The Home, competitions list, detail page and workshop records also describe different event datasets. ([workshopsData.js](../src/data/workshopsData.js), [Competitions.jsx](../src/pages/Competitions.jsx), [CompetitionDetails.jsx](../src/pages/CompetitionDetails.jsx), [Home.jsx](../src/pages/Home.jsx), [Footer.jsx](../src/components/Footer.jsx))

### Maintainability and quality

- **Unrouted/unused source:** `AdminCompetition.jsx` and `AdminWorkshops.jsx` are not referenced by the router. The unreferenced `Activities.jsx`, one-off `remove_navbars.ps1` script and unused React/Vite starter SVGs were removed during cleanup. ([App.jsx](../src/App.jsx), [AdminCompetition.jsx](../src/pages/AdminCompetition.jsx), [AdminWorkshops.jsx](../src/pages/AdminWorkshops.jsx))
- **Duplicated admin logic and large screens:** event/competition/workshop builders repeat sidebars, toast patterns, image preview and publishing UI. `Home.jsx`, `Competitions.jsx`, `AdminEvents.jsx`, `AdminCompetition.jsx` and `AdminWorkshops.jsx` each contain large inline page implementations rather than shared page-level components. ([Home.jsx](../src/pages/Home.jsx), [Competitions.jsx](../src/pages/Competitions.jsx), [AdminEvents.jsx](../src/pages/AdminEvents.jsx), [AdminCompetition.jsx](../src/pages/AdminCompetition.jsx), [AdminWorkshops.jsx](../src/pages/AdminWorkshops.jsx))
- **No loading/API error states:** there is no remote data layer to show loading or server errors. Some catalogue pages have empty states, but most screen data is static and there is no shared error boundary or not-found page. ([App.jsx](../src/App.jsx), [Competitions.jsx](../src/pages/Competitions.jsx), [Workshops.jsx](../src/pages/Workshops.jsx), [Gallery.jsx](../src/pages/Gallery.jsx))
- **Accessibility gaps:** many login and registration labels are not programmatically associated with inputs; numerous icon-only buttons do not have accessible names; admin modal behavior/focus management is unclear. Some other controls do provide labels/ARIA attributes, so coverage is inconsistent. ([Login.jsx](../src/pages/Login.jsx), [Registration.jsx](../src/pages/Registration.jsx), [AdminEvents.jsx](../src/pages/AdminEvents.jsx), [Competitions.jsx](../src/pages/Competitions.jsx))
- **Hardcoded/demonstration data:** names, enrollment records, KPIs, prices, dates, IDs and confirmation copy appear inline or in local constants. Remote image hosting makes appearance dependent on third-party URLs. ([AdminDashboard.jsx](../src/pages/AdminDashboard.jsx), [RegistrationSuccess.jsx](../src/pages/RegistrationSuccess.jsx), [SecureCheckout.jsx](../src/pages/SecureCheckout.jsx), [Competitions.jsx](../src/pages/Competitions.jsx), [workshopsData.js](../src/data/workshopsData.js))
- **Documentation drift:** the README is the generic React/Vite template and does not document the academy app. ([README.md](../README.md))
- **Informal backlog remains:** `improvements.md` mixes checked-off items and unresolved notes (including inert feature requests), so it is not a reliable implementation/status record. No `TODO`/`FIXME` markers were found in the frontend source scan. ([improvements.md](../improvements.md), [src/](../src/))

## 12. Missing Pieces

These are absent while clearly implied by controls or copy already present; they are not proposed as new scope.

| Implied by current UI/copy | Missing in current implementation | Evidence |
|---|---|---|
| Student/admin login and “Remember Me” | Credential verification, session persistence, role enforcement and logout invalidation. | [Login.jsx](../src/pages/Login.jsx), [App.jsx](../src/App.jsx), [AdminDashboard.jsx](../src/pages/AdminDashboard.jsx) |
| “Forgot Password?” and office assistance | Working reset/contact destinations. | [Login.jsx](../src/pages/Login.jsx) |
| Student account and code-of-conduct consent | Account submission/storage and a real code-of-conduct destination. | [SignUp.jsx](../src/pages/SignUp.jsx) |
| Workshop/event enrollment | Capturing participant fields, handling the optional video upload, confirming an actual enrollment and connecting it to the selected event. | [Registration.jsx](../src/pages/Registration.jsx), [workshopsData.js](../src/data/workshopsData.js) |
| Secure checkout and payment receipt | Payment-provider integration, required card/payment validation, transaction outcome and receipt delivery. | [SecureCheckout.jsx](../src/pages/SecureCheckout.jsx), [RegistrationSuccess.jsx](../src/pages/RegistrationSuccess.jsx) |
| Per-competition details and sharing | Dynamic detail route/identifier and item-specific share URL. | [Competitions.jsx](../src/pages/Competitions.jsx), [CompetitionDetails.jsx](../src/pages/CompetitionDetails.jsx) |
| Search/filter controls on Swaralaya competition page | Search and category/status filtering behavior. | [SwaralayaCompetitions.jsx](../src/pages/SwaralayaCompetitions.jsx) |
| Admin publish/save/upload/export and dashboard modules | Durable event/workshop records, actual file upload, CSV download, live student/settings/notification data and protected admin access. | [AdminEvents.jsx](../src/pages/AdminEvents.jsx), [AdminDashboard.jsx](../src/pages/AdminDashboard.jsx) |
| “View My Dashboard” after success | A registered student dashboard route and corresponding student data. | [RegistrationSuccess.jsx](../src/pages/RegistrationSuccess.jsx), [App.jsx](../src/App.jsx) |
| Newsletter and support/contact actions | Submission destination/backend; footer email button currently has no submit behavior, and support only shows local confirmation. | [Footer.jsx](../src/components/Footer.jsx), [LegalSupport.jsx](../src/pages/LegalSupport.jsx) |
| Unknown URL handling | Explicit not-found screen or redirect. | [App.jsx](../src/App.jsx) |
