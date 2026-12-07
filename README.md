# RoutePilot – Logistics Shipment Monitor

A responsive React application designed to help logistics operations teams monitor shipments, identify delivery risks, and manage shipment status from a centralized dashboard.

**Built with React and JavaScript.**

This project was developed as part of the Frontend Engineer Technical Exercise.

---

## 1. Project Overview

### Problem Statement

Logistics operations teams need a simple and efficient way to monitor multiple shipments, track delivery progress, identify delayed shipments, and review shipment information.

When shipment information is difficult to access or spread across different systems, operations teams may struggle to identify delivery issues and take timely action.

RoutePilot addresses this problem through a centralized shipment monitoring dashboard.

### Intended User

The primary user is a:

- Logistics Operations Manager
- Shipment Coordinator
- Delivery Operations Team Member

### Project Goal

To provide a clear workspace where users can:

- Monitor overall shipment performance.
- Identify delayed and at-risk shipments.
- Search and filter shipment records.
- Review individual shipment details.
- Update shipment statuses.
- Access the dashboard across desktop, tablet, and mobile devices.

---

## 2. Key Features

### Dashboard Overview

- Total shipment count.
- In-transit shipment count.
- Delayed or at-risk shipment count.
- Delivered shipment count.

### Shipment Management

- Shipment records displayed in a structured table.
- Shipment ID and customer information.
- Origin and destination details.
- Carrier information.
- Estimated delivery information.
- Shipment progress indicators.

### Search, Filter and Sort

Users can explore shipment records through multiple methods:

- Search by shipment ID.
- Search by customer name.
- Search by origin and destination.
- Search by carrier.
- Filter by shipment status.
- Filter by priority.
- Sort by shipment ID or shipment progress.

### Shipment Details

- Open an individual shipment.
- View route and carrier information.
- Review shipment milestones.
- View delivery progress.
- Update shipment status.

### Interactive Experience

- Shipment status updates using React state.
- Dashboard metrics update when shipment data changes.
- Search and filter results update dynamically.
- Empty state when no matching shipments are available.

### Responsive Design

- Desktop dashboard layout.
- Tablet-friendly layout.
- Mobile-responsive interface.
- Expandable mobile navigation sidebar.
- Sticky top navigation header for easier access while scrolling.

---

## 3. Technology Stack

The application follows the technical guidelines specified in the assignment.

| Technology | Purpose |
|---|---|
| React | Component-based user interface |
| JavaScript (ES6+) | Application logic and state management |
| Vite | Development server and build tooling |
| CSS3 | Responsive styling and layout |
| Lucide React | Interface icons |

**Technical guideline compliance:**

- React: Used.
- JavaScript: Used.
- TypeScript: Not required.
- Backend: Not required for this exercise.

No additional frontend framework or external state-management library is required.

---

## 4. Getting Started

### Prerequisites

Install the following before running the application:

- Node.js 18 or newer
- npm
- Git
- A code editor such as Visual Studio Code

### Clone the Repository

```bash
git clone https://github.com/kolhedhiraj/routepilot-logistics-shipment-monitor.git
```

### Navigate to the Project

```bash
cd routepilot-logistics-shipment-monitor
```

### Install Dependencies

```bash
npm install
```

### Start Development Server

```bash
npm run dev
```

Open the local URL provided by Vite, usually:

```text
http://localhost:5173
```

### Create Production Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

---

## 5. Project Structure

```text
routepilot-logistics-shipment-monitor/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── ShipmentTable.jsx
│   │   └── ShipmentDetails.jsx
│   │
│   ├── data/
│   │   └── shipments.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
│
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

### File Responsibilities

**App.jsx**
- Main application component.
- Manages shipment state.
- Handles search, filtering and sorting.
- Manages selected shipment.
- Handles shipment status updates.
- Calculates dashboard metrics.

**ShipmentTable.jsx**
- Displays shipment records.
- Handles shipment selection.
- Receives shipment data through props.
- Displays the empty state.

**ShipmentDetails.jsx**
- Displays selected shipment information.
- Shows carrier and route information.
- Displays shipment milestones.
- Provides the shipment status update interaction.

**shipments.js**
- Contains illustrative shipment records.
- Provides the initial data used by the dashboard.

**styles.css**
- Contains application styling.
- Handles responsive layouts.
- Defines dashboard, table, sidebar and details panel styles.

**main.jsx**
- Application entry point.
- Renders the React application.

---

## 6. Application Architecture

The application follows a component-based architecture.

The main component, `App.jsx`, acts as the central state owner and coordinates communication between child components.

### Architecture Flow

```text
             main.jsx
                |
                v
              App.jsx
                |
       -------------------
       |        |        |
       v        v        v
    Metrics  Shipment  Shipment
              Table    Details
       |        |        |
       |        |        |
       ---------         |
           |             |
           v             v
       React State <------
           |
           v
       UI Updates
```

### Component Communication

- Parent-to-child communication happens through props.
- Child-to-parent communication happens through callback functions.
- Shared shipment data is maintained in the parent component.
- React re-renders the relevant interface when state changes.

---

## 7. Data Flow and State Management

The application uses React's built-in state management.

### Initial Data

Initial shipment records are imported from:

```text
src/data/shipments.js
```

The shipment collection is stored in React state inside `App.jsx`.

### Search and Filtering

The application derives the visible shipment records from:

- Search query.
- Selected shipment status.
- Selected priority.
- Sorting preference.

`useMemo` is used for derived shipment data so that filtering and sorting are recalculated when their dependencies change.

### Shipment Selection

When a user selects a shipment:

1. The selection callback is triggered.
2. The selected shipment is stored in the parent component.
3. The details component receives the selected shipment through props.
4. The shipment details panel displays the selected record.

### Shipment Status Update

When a user updates a shipment status:

1. The details component calls the status update callback.
2. The parent component updates the matching shipment.
3. The selected shipment is also updated.
4. React re-renders the affected interface.
5. Dashboard metrics and shipment records reflect the updated state.

### Why useState?

The application has a relatively small amount of shared state.

Using React's `useState` keeps the implementation straightforward without introducing unnecessary state-management dependencies.

---

## 8. Assignment Requirements Coverage

| Assignment requirement | Implementation |
|---|---|
| Specialized real-world domain | Logistics shipment monitoring |
| Clear primary user | Logistics operations coordinator |
| Primary dashboard/workspace | Shipment monitoring dashboard |
| Meaningful domain data | Shipment IDs, routes, carriers, ETAs and progress |
| At least two exploration methods | Search, filtering and sorting |
| Detail view | Shipment details panel |
| State-changing action | Shipment status update |
| Empty state | No matching shipment message |
| Responsive design | Desktop, tablet and mobile layouts |
| Accessibility | Semantic elements, labels and keyboard support |
| React architecture | Reusable components and parent-child data flow |
| Documentation | This README |

### Loading and Error State Considerations

The current application uses bundled local sample data and does not make asynchronous API requests.

Therefore:

- An empty state is implemented.
- A real API loading state is not currently required by the local data flow.
- A network error state is not currently triggered because there is no network request.

If the application is connected to a backend or carrier API, explicit loading, error, retry, and recovery states should be added.

---

## 9. Accessibility and Usability

Accessibility and usability considerations include:

- Semantic HTML elements.
- Accessible labels for interactive controls.
- Accessible names for icon-only buttons.
- Keyboard support for shipment selection.
- Dialog role and accessible title for the details panel.
- Status information communicated through text as well as color.
- Responsive layouts for different screen sizes.
- Reduced-motion preferences respected in CSS.

### Further Accessibility Improvements

- Complete keyboard navigation.
- Focus management when opening and closing the details panel.
- Focus restoration to the selected shipment.
- Screen-reader announcements for shipment status updates.

---

## 10. Testing Approach

The following manual test scenarios should be verified.

| Test scenario | Expected result |
|---|---|
| Search by shipment ID | Matching shipment displayed |
| Search by customer | Matching customer shipments displayed |
| Filter by status | Only matching statuses displayed |
| Filter by priority | Only matching priorities displayed |
| Sort shipments | Shipment order changes |
| Select shipment | Correct details displayed |
| Update shipment status | Updated status displayed |
| Update shipment status | Dashboard metrics recalculated |
| Search with no matches | Empty state displayed |
| Resize to mobile | Responsive layout displayed |
| Open mobile navigation | Sidebar expands and can be closed |

### Automated Testing – Future Scope

Automated testing is not currently included.

For future improvements, I would consider:

- Vitest for unit testing.
- React Testing Library for component testing.
- Playwright for end-to-end testing.

---

## 11. Technical Decisions and Tradeoffs

### Local Data Instead of Backend

The assignment does not require a backend.

I used local JavaScript data to focus on frontend architecture, component design, state management, and user interactions.

### useState Instead of Redux

The application has limited shared state.

React's built-in state management is sufficient for this scope.

### Custom CSS

Custom CSS provides control over the dashboard layout, responsive behavior, and visual design without introducing a large component framework.

### Shipment Status Update

I implemented shipment status updates as the primary state-changing interaction.

This demonstrates how data flows between components and how React updates the UI.

### No Live GPS Integration

The current application uses illustrative shipment data. It does not claim to provide real-time tracking or live carrier information.

---

## 12. What I Would Improve Next

If I had additional development time, I would consider:

1. Integrating shipment and carrier APIs.
2. Adding real loading, error, and retry states.
3. Persisting shipment updates through a backend.
4. Adding authentication and role-based permissions.
5. Adding shipment event history and audit logs.
6. Adding automated unit and integration tests.
7. Implementing pagination for large shipment datasets.
8. Improving dialog focus management and keyboard accessibility.
9. Adding live tracking updates using WebSockets or server-sent events if supported by the backend.

These improvements would be introduced according to actual product requirements.

---

## 13. Demo Guide

For the technical interview, I recommend demonstrating the following workflow:

1. Open the RoutePilot dashboard.
2. Explain the dashboard summary metrics.
3. Search for shipment `SHP-2047`.
4. Apply a shipment status filter.
5. Apply a priority filter.
6. Change the sorting option.
7. Open a shipment's details panel.
8. Explain its route, carrier, estimated delivery and milestones.
9. Update the shipment status.
10. Show how the dashboard and shipment list update.
11. Resize the browser to demonstrate responsive behavior.
12. Open the mobile navigation sidebar and demonstrate the sticky header.

This walkthrough demonstrates the application's main features and React state flow.

---

## 14. Assumptions and Limitations

- All shipment records are fictional sample data.
- Shipment locations, routes, carrier names and ETAs are illustrative.
- There is no backend or database integration.
- Changes to shipment status are held in React state and reset when the page is refreshed.
- There is no real-time GPS or carrier tracking.
- Automated tests are not yet included.

These assumptions keep the project focused on the frontend requirements of the technical exercise.

---

## 15. Author and Repository

**Developer:** Dhiraj Kolhe

**GitHub Repository:**

https://github.com/kolhedhiraj/routepilot-logistics-shipment-monitor

**Project:** RoutePilot – Logistics Shipment Monitor

**Technology:** React + JavaScript

---

*Developed as a frontend engineering technical exercise, with a focus on practical problem-solving, reusable React components, state management, responsive design, and maintainable code.*
