# YSSE Main Portal

A multi-page React portal for **YSSE (Youth Stage for Skills & Empowerment)**, "Stage of Innovation".

**Week 10 update: Course & Program System.** Visitors can now explore a catalogue of courses, search and filter it, open a dynamic details page for each course, and complete a validated enrollment form that ends with a confirmation summary. Course data comes from the mock REST API (**JSON Server**) through the **Fetch API**, continuing the Week 9 approach.

> **Demonstration only:** all courses in `db.json` are fictional sample data. They are **not** officially offered YSSE programs. The enrollment form is a frontend demonstration: submissions are validated in the browser and summarised on a confirmation page, but **nothing is sent to, stored by, or received by YSSE**. The interface states this on the listing, details, form, and confirmation pages.

> Earlier weeks: Week 9 made notices and events dynamic (JSON Server + Fetch API with loading, error, and empty states). Week 8 restyled the portal with Tailwind CSS. Week 7 added routing, program pages, and the contact form. All of it is preserved.

## Project Description

The portal has **Home, About, Notices, Events, Programs, Program Details, Courses, Course Details, Enrollment, Enrollment Confirmation, and Contact** pages, plus a custom 404 page. It uses React Router for navigation, a shared layout with a responsive navbar and footer, Tailwind CSS for all styling, Framer Motion for animation, and a JSON Server mock API for notices, events, and courses.

## Technologies Used

- **React 19**: functional components and hooks (`useState`, `useEffect`, `useMemo`, `useCallback`, `useRef`, `useSyncExternalStore`)
- **Vite**: build tool and dev server
- **Tailwind CSS v4** (via `@tailwindcss/vite`): utility-first styling with a custom theme
- **React Router DOM v7**: routing, dynamic segments, `useParams`, `useSearchParams`, `useNavigate`, `useLocation`
- **Fetch API**: HTTP requests to the mock API
- **JSON Server**: local mock REST API built from `db.json` (dev dependency)
- **Framer Motion**: page, card, filter, accordion, modal, progress, and success animations (respects the OS "reduce motion" setting via `MotionConfig reducedMotion="user"`)

No jQuery, direct DOM manipulation, Redux or other state libraries, or UI component frameworks (Bootstrap, Material UI, ...) are used.

## Week 10 Features

### Routes

| Route | Page | Purpose |
| --- | --- | --- |
| `/courses` | `Courses.jsx` | Course listing with search, filters, sorting, saving, and comparison |
| `/courses/:id` | `CourseDetails.jsx` | Dynamic course details page (`useParams` → `GET /courses/:id`) |
| `/courses/:id/enroll` | `Enrollment.jsx` | Enrollment form, with the course pre-selected from the URL |
| `/enrollment-success` | `EnrollmentSuccess.jsx` | Confirmation and summary of the submitted (demo) application |

A **Courses** link was added to the main navigation and footer, and the Home page shows a **Featured Courses** section.

### A. Course listing page (`/courses`)
- **12 sample courses** across 8 categories, fetched from `GET /courses`
- Reusable **`CourseCard`** rendered dynamically by **`CourseGrid`** in a responsive grid (1 → 2 → 3 columns)
- Each card shows: **image or visual placeholder**, **title**, **short description**, **category**, **duration**, **difficulty level** (signal-bar indicator), **enrollment status** badge (Open / Closing Soon / Upcoming / Closed), format, fee, and a **View Details** button
- Courses without an image (or whose image fails to load) get a **branded placeholder** built from the category's gradient and icon
- Hero with **animated course counts** (total courses, categories, open for enrollment) and a **Featured courses** section
- Loading skeletons, an error state with **Retry**, and a **"No courses available"** message when the API returns an empty list

### B. Dynamic course details page (`/courses/:id`)
- `useParams()` reads the id; `useCourse(id)` requests `GET /courses/:id`
- Shows all required information: **title, description, category, duration, difficulty level, course overview, learning objectives, course content / curriculum, prerequisites, enrollment information,** and an **Enroll Now** button
- Banner with the course image, breadcrumb, quick facts, a **Back to Courses** link (it restores the catalogue filters the visitor had), and **Save** button
- **Curriculum accordion** (expand / collapse each module or all)
- **Sticky section navigation** that highlights the section being read
- **Enrollment Information** card: animated seats meter, deadline countdown, start date, schedule, format, commitment, language, fee, certificate
- Enroll Now is disabled with an explanation for **Upcoming** and **Closed** courses
- **Invalid ids** (e.g. `/courses/999`) show a **"Course Not Found"** message; a server failure shows an error state with Retry
- "You might also like" related courses

### C. Course data structure

Courses live in `db.json` under `"courses"` and are served by JSON Server. Example (shortened):

```json
{
  "id": "1",
  "title": "Web Development Fundamentals",
  "description": "Learn the building blocks of the modern web...",
  "category": "Technology",
  "duration": "8 Weeks",
  "level": "Beginner",
  "image": "/images/courses/web-development.jpg",
  "enrollmentStatus": "Open",
  "featured": true,
  "overview": "An introductory, project-based course...",
  "objectives": ["Write well-structured, accessible HTML documents", "..."],
  "curriculum": [
    { "title": "Introduction to Web Development", "summary": "How the web works..." },
    { "title": "HTML Fundamentals", "summary": "Semantic elements, forms..." }
  ],
  "prerequisites": ["Basic computer knowledge", "A laptop or desktop computer"],
  "skills": ["HTML5", "CSS3", "JavaScript"],
  "mode": "Online",
  "schedule": "Tue & Thu, 7:00 – 9:00 PM",
  "weeklyHours": 5,
  "language": "English & Bangla",
  "startDate": "2027-01-12",
  "enrollmentDeadline": "2027-01-05",
  "seats": 40,
  "seatsFilled": 26,
  "fee": "Free",
  "certificate": "Certificate of completion"
}
```

Upcoming courses also have an `enrollmentOpens` date. Fixed options (levels, statuses, category themes, sort options, education levels) are in `src/data/courses.js`.

### D. Enrollment page and form (`/courses/:id/enroll`)
- Fields: **Full Name, Email Address, Phone Number, Institution / University, Current Education Level, Course Selection, Why do you want to join this course?, Relevant Experience (optional)**, plus a required "this is a demonstration" acknowledgement
- The **course is pre-selected** from the course the visitor came from; the sidebar card updates if they pick another course
- **Controlled inputs** managed with `useState`, with `onChange`, `onBlur`, and `onSubmit` handlers
- Appropriate input types: `email`, `tel`, `select`, `textarea`, `checkbox`, with `autocomplete` hints
- **Clear form** button resets every field
- Closed / upcoming courses cannot be selected, and opening the form for one shows an explanation

### E. Form validation (`src/utils/validateEnrollment.js`)

| Field | Rules |
| --- | --- |
| Full Name | required, 3–80 characters, letters / spaces / `-` `'` `.` only |
| Email | required, valid email format |
| Phone | required, digits, spaces, dashes, brackets and a leading `+` only, 10–15 digits |
| Institution | required, at least 3 characters |
| Education Level | required selection |
| Course Selection | required, must exist and be open for enrollment |
| Motivation | required, 50–1000 characters (live counter + progress bar) |
| Relevant Experience | optional; if filled in, 20–1000 characters |
| Acknowledgement | must be ticked |

- Errors appear **under each field** after it is touched, or for every field after a submit attempt
- A failed submit shows an **error summary** (links jump to each field), moves focus to it, and shakes it slightly. **Submission is blocked** until everything is valid. No browser `alert()`s are used.
- Valid fields show a green tick, and an **enrollment progress indicator** tracks completion of each step

### F. Enrollment confirmation (`/enrollment-success`)
- After validation, a **review dialog** (confirmation modal) shows the answers; **Confirm & Submit** navigates to the confirmation page with the data in router state
- The confirmation page shows an animated success icon, the **selected course name**, a **summary of the submitted information**, a demo reference, **Back to Course Listing**, View course details, and Print summary
- The wording never claims the application was submitted to or received by YSSE
- Visiting the page directly shows a "No enrollment to show" message

### 4. Course search and filtering
- **Search** by title or description
- **Filter by category** (chips) and **difficulty level** (segmented control), plus enrollment status
- All filters **combine**, and active filters show as removable chips
- **Reset Filters** button, plus a **no-results** message with its own reset action
- Filters live in the URL query string (`/courses?q=web&level=Beginner`), so they survive reloads, can be shared, and are restored by "Back to Courses"

### Optional enhancements implemented
Course availability badges · featured course section · sorting (featured, title, duration, difficulty, start date) · curriculum accordion · enrollment progress indicator · character counters · confirmation modal before submission · save / bookmark courses (`localStorage`) with a "Saved only" filter · **course comparison** (up to 3 courses side by side) · total available courses display.

## Project Structure

```
ysse-main-portal/
├── db.json                     # Mock API data (notices, events, courses)
├── db.empty.json               # Empty data set for testing empty states
├── public/images/courses/      # Course cover images served at /images/courses/*
├── scripts/
│   ├── capture-week9-screenshots.mjs
│   └── capture-week10-screenshots.mjs   # Week 10 screenshots
├── src/
│   ├── components/
│   │   ├── CourseCard.jsx  CourseGrid.jsx  CourseFilter.jsx  SearchBar.jsx
│   │   ├── CourseCover.jsx  CourseBadges.jsx  CourseCompare.jsx  CourseSkeleton.jsx
│   │   ├── CurriculumAccordion.jsx  EnrollmentInfoCard.jsx  AnimatedCounter.jsx
│   │   ├── EnrollmentForm.jsx  FormInput.jsx  FormError.jsx  Modal.jsx  Icon.jsx
│   │   └── ... (Navbar, Footer, Button, Badge, NoticeCard, EventCard, states, ...)
│   ├── data/
│   │   ├── courses.js          # Course options: levels, statuses, themes, sort, education levels
│   │   ├── programs.js  navigation.js
│   ├── hooks/
│   │   ├── useCourses.js       # useCourses() list + useCourse(id) single course
│   │   ├── useCourseFilters.js # URL-driven search / filter / sort
│   │   ├── useBookmarks.js     # saved courses in localStorage
│   │   └── useFetch.js  useNotices.js  useEvents.js  useSearchFilter.js
│   ├── pages/
│   │   ├── Courses.jsx  CourseDetails.jsx  Enrollment.jsx  EnrollmentSuccess.jsx
│   │   └── Home.jsx  About.jsx  Notices.jsx  Events.jsx  Programs.jsx  ProgramDetails.jsx  Contact.jsx  NotFound.jsx
│   ├── services/
│   │   ├── api.js              # shared fetch wrapper (response.ok check, friendly errors)
│   │   └── courseApi.js        # getCourses(), getCourseById(id)
│   ├── utils/
│   │   ├── validateEnrollment.js
│   │   └── formatDate.js
│   ├── layouts/MainLayout.jsx
│   ├── App.jsx                 # Route definitions
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Quick Start (TL;DR)

```bash
npm install        # once, after downloading the project
npm run api        # terminal 1 - keep it open (mock API on http://localhost:3000)
npm run dev        # terminal 2 - keep it open (website on http://localhost:5173)
```

Then open **http://localhost:5173/courses** in your browser. Full step-by-step instructions follow below.

## Installation

### 1. Prerequisites

| Tool | Version | Check it with |
| --- | --- | --- |
| [Node.js](https://nodejs.org/) (includes npm) | 20 or newer (tested on Node 24, npm 12) | `node -v` and `npm -v` |
| [Git](https://git-scm.com/) | any recent version | `git --version` |
| A modern browser | Chrome, Edge, Firefox, or Safari | - |

### 2. Get the code

Clone the repository (replace the URL with this repository's GitHub URL) and move into the folder:

```bash
git clone <repository-url>
cd ysse-main-portal
```

Or download the ZIP from GitHub (**Code → Download ZIP**), extract it, and open a terminal inside the extracted folder (the folder that contains `package.json`).

### 3. Install dependencies

```bash
npm install
```

This creates the `node_modules/` folder (it is not stored in the repository) and also installs JSON Server, which is listed in `devDependencies`. It only has to be run once, or again after `package.json` changes.

## API Setup (JSON Server)

The course, notice, and event data is stored in **`db.json`**. JSON Server turns that file into a REST API.

Open a terminal in the project folder and run:

```bash
npm run api          # same as: npx json-server db.json --port 3000
```

The terminal prints the server address and the available resources (`/notices`, `/events`, `/courses`). **Leave this terminal open**: closing it stops the API.

To check it is working, open **http://localhost:3000** in a browser. You should see the JSON Server page listing `/notices`, `/events`, and `/courses` (12 items). These URLs return raw JSON:

| Method | URL | Returns |
| --- | --- | --- |
| GET | `http://localhost:3000/courses` | array of course objects |
| GET | `http://localhost:3000/courses/:id` | one course (404 if the id does not exist) |
| GET | `http://localhost:3000/notices` | array of notice objects |
| GET | `http://localhost:3000/events` | array of event objects |

**Configuration (optional):** copy `.env.example` to `.env.local` to change the API URL (`VITE_API_URL`, default `http://localhost:3000`) or to add an artificial delay in milliseconds (`VITE_API_DELAY_MS`) so loading skeletons stay visible. Restart `npm run dev` after changing env files.

## Running the Application

The project needs **two terminals running at the same time**, both opened in the project folder.

**Terminal 1: start the mock API**

```bash
npm run api
```

**Terminal 2: start the React app**

```bash
npm run dev
```

Vite prints `Local: http://localhost:5173/`. Hold **Ctrl** and click the link, or type the address into your browser. Leave this terminal open too.

### What to open

| URL | What you will see |
| --- | --- |
| http://localhost:5173/ | Home page, including the **Featured Courses** section |
| http://localhost:5173/courses | **Course listing**: hero, featured courses, search, filters, sorting, 12 course cards |
| http://localhost:5173/courses/1 | **Course details** for "Web Development Fundamentals" (try ids `1`–`12`) |
| http://localhost:5173/courses/999 | "Course Not Found" message for an invalid id |
| http://localhost:5173/courses/1/enroll | **Enrollment form** with the course pre-selected |
| http://localhost:5173/enrollment-success | Confirmation page. Reach it by completing the form; opened directly it shows "No enrollment to show". |
| http://localhost:5173/notices, `/events`, `/programs`, `/about`, `/contact` | Pages from earlier weeks |

The normal visitor flow is: **Courses** (navbar) → **View Details** on a card → **Enroll Now** → fill in the form → **Review & Submit** → **Confirm & Submit** → confirmation page → **Back to Course Listing**.

> If the course pages show **"We couldn't load the courses"**, the API in Terminal 1 is not running. Start it with `npm run api`, then click **Retry**.

### Stopping the app

Press **Ctrl + C** in each terminal (answer `Y` if asked "Terminate batch job?").

### Other scripts

```bash
npm run build              # production build into dist/
npm run preview            # serve the production build at http://localhost:4173 (run build first; API must be running)
npm run lint               # lint with oxlint
npm run api:empty          # start the API with no data (to see the "no courses" empty state)
npm run screenshots        # capture Week 10 screenshots (API + dev server must be running)
npm run screenshots:week9  # capture Week 9 screenshots
```

### Troubleshooting

| Problem | Fix |
| --- | --- |
| `'npm' is not recognized` / `node: command not found` | Install Node.js, then close and reopen the terminal. |
| PowerShell: `npm.ps1 cannot be loaded because running scripts is disabled` | Use **Command Prompt** instead, or run `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` once in PowerShell. |
| `Port 3000 is already in use` / `EADDRINUSE` | Another API is already running. Close the other terminal, or stop the process using port 3000. |
| Vite starts on `5174` instead of `5173` | Port 5173 is busy (often another `npm run dev`). Use the URL Vite prints, or close the other dev server. |
| Courses page shows "We couldn't load the courses" | Terminal 1 (`npm run api`) is not running or was closed. |
| `npm run screenshots` says `Chrome/Edge not found` | Install Chrome or Edge, or set the `CHROME_PATH` environment variable to the browser's `.exe` path. |

## Testing the Course System

| What to test | How |
| --- | --- |
| Listing | Open `/courses` and check the 12 cards, featured section, and counts |
| Search + filters | Type "development", choose **Beginner**, pick a category, then **Reset Filters** |
| No results | Search "robotics" with **Advanced** selected |
| Details | Click **View Details** on any card, try the curriculum accordion and section tabs |
| Invalid id | Open `/courses/999` |
| Closed / upcoming | Open `/courses/9` (closed) or `/courses/5` (upcoming): Enroll Now is disabled |
| Validation | On `/courses/1/enroll` click **Review & Submit** with an empty form, then try `name@mail` or `12345` |
| Confirmation | Fill the form correctly, tick the acknowledgement, **Review & Submit** → **Confirm & Submit** |
| Save / compare | Tap the heart on cards, use **Saved only**; tick **Compare** on 2–3 cards and open the comparison |
| Loading / error / empty | Loading: set `VITE_API_DELAY_MS=2000` in `.env.local` and restart `npm run dev`. Error: stop the API (Ctrl + C in Terminal 1) and reload. Empty: stop the API and run `npm run api:empty` instead. |

## Screenshots

Week 10 screenshots are generated into `screenshots/week-10/` by `npm run screenshots`. To regenerate them, keep `npm run api` and `npm run dev` running, open a **third terminal** in the project folder, and run:

```bash
npm run screenshots
```

It prints a ✓ line for each file as it is saved. Headless Chrome/Edge is used and no extra packages are needed. Loading, error, and empty states are produced by intercepting API requests, so the real API does not need to be stopped. The `screenshots/` folder is listed in `.gitignore`, so the images are submitted separately rather than pushed to GitHub.

- Course listing: `01`–`03`
- Search & filtering: `04`–`08` (search + level, category, combined, status + sort, no results), comparison: `09`
- Course details: `10` (Web Development), `11` (UI/UX Design), `12` (placeholder cover), `13` (curriculum), `14` (closed), `15` (not found)
- Enrollment form: `16`; validation errors: `17`–`19`; completed progress: `20`; review dialog: `21`; confirmation: `22`
- States: `23` loading, `24` error, `25` empty; Home featured courses: `26`
- Responsive: `tablet-01`–`02`, `mobile-01`–`05`

## Notes

- JSON Server is a development tool only; in production these endpoints would be replaced by a real backend.
- The enrollment and contact forms validate input but do not send data anywhere.
- Courses, notices, events, programs, contact details, and impact figures are sample or placeholder content, not official YSSE data.
- Course cover photos are the same stock images used elsewhere in the portal; courses without a photo use a generated visual placeholder.
