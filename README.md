# RoutePilot — Logistics Shipment Monitor

A small React workspace for logistics operations teams to monitor shipment progress, spot delivery exceptions and review individual shipment records.

This project was built as a focused response to the Frontend Engineer Technical Exercise. It uses illustrative local data; it is not connected to a carrier, GPS provider or backend service.

## 1. Problem and intended user

**Problem:** Operations teams need a quick way to understand which shipments are moving as expected and which ones may need attention. Shipment information is easier to act on when status, route, estimated delivery and progress can be reviewed together.

**Primary user:** A logistics operations coordinator or operations manager who monitors daily shipments and follows up on exceptions.

## 2. Features

- Overview cards for total, in-transit, delayed/at-risk and delivered shipments.
- Shipment table with route, carrier, estimated delivery, status and progress.
- Search by shipment ID, customer, origin, destination or carrier.
- Status tabs and an optional priority filter.
- Sorting by shipment ID or progress.
- Shipment detail panel with carrier information and a milestone timeline.
- Status update interaction to demonstrate application state changes.
- Empty state when no records match the current search and filters.
- Responsive layout for desktop, tablet and mobile widths.
- Keyboard-accessible shipment row selection and labelled controls.

## 3. Technology choices

| Technology | Why it is used |
| --- | --- |
| React | Component-based UI and predictable state-driven rendering |
| JavaScript | Keeps the exercise focused and avoids unnecessary setup |
| Vite | Lightweight local development server and production build |
| CSS | Custom responsive styling without adding a large UI dependency |
| Lucide React | Consistent interface icons |

No backend is required by the exercise. The sample data lives in `src/data/shipments.js`.

## 4. Getting started

### Requirements

- Node.js 18 or newer
- npm

### Install and run

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

### Production build

```bash
npm run build
npm run preview
```

## 5. Project structure

```text
logistics-shipment-monitor/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── styles.css
    ├── data/
    │   └── shipments.js
    └── components/
        ├── ShipmentTable.jsx
        └── ShipmentDetails.jsx
```

## 6. Architecture and data flow

- `src/data/shipments.js` exports the initial sample shipment records.
- `App.jsx` owns the shipment collection and page-level UI state: search, status filter, priority filter, sort order and selected shipment.
- `ShipmentTable` receives the filtered records and an `onSelect` callback. It does not own or mutate shipment data.
- `ShipmentDetails` receives the selected record and callbacks for closing the panel and updating a shipment status.
- When a status changes, `App.jsx` updates the shipment collection with a functional state update. React then recalculates the metrics and visible table rows.

The filtering and sorting pipeline is wrapped in `useMemo` so it is recalculated when its inputs change. For the small sample data set, this is not essential for speed; it also makes the derived view explicit.

## 7. Key decisions, assumptions and tradeoffs

- **Local sample data:** Chosen because a backend is explicitly optional. Carrier names, tracking references and milestones are demonstration data, not live information.
- **Page-level state:** The app is small enough that React state in `App.jsx` is straightforward. A global state library would add complexity without much benefit here.
- **Status update instead of full shipment creation:** One meaningful action that changes application state is required. Updating status demonstrates the data flow without expanding the exercise into a full logistics platform.
- **CSS rather than a component framework:** This keeps the visual system and responsive behavior easy to inspect.
- **No map or live GPS:** The brief asks for shipment monitoring, but does not require real-time geolocation. A map would imply location data that this demo does not have.
- **No authentication or persistence:** Refreshing the browser resets changes because the demo has no backend or local persistence.

## 8. Error, loading and empty states

The current demo includes a meaningful empty state for searches and filters that return no results. Since data is bundled locally and there are no asynchronous requests, a real loading or network error state is not naturally triggered. If a carrier API were introduced, I would add explicit loading, retry and error states around that request rather than simulate them unnecessarily.

## 9. Accessibility and usability

- Semantic headings, navigation, table markup and form labels.
- Accessible labels for icon-only buttons and search.
- Shipment rows can be opened using Enter when focused.
- Dialog panel has a dialog role and accessible title.
- Reduced-motion preference is respected in CSS.
- Status is communicated with text as well as color.

Further improvements could include focus trapping and returning focus to the row that opened the detail panel.

## 10. Testing approach

Before submission, manually verify:

1. Search works for shipment ID, customer, route and carrier.
2. Status tabs and priority filter can be combined.
3. Sorting changes the visible order.
4. Selecting a row opens the correct shipment detail.
5. Updating status changes the detail view, table and summary metrics.
6. Clearing search and filters restores the full list.
7. A no-match search displays the empty state.
8. The layout remains usable at mobile widths.

With more time, I would add unit tests for filtering and status updates, component tests for the detail panel, and an end-to-end test for the main operations flow.

## 11. What I would improve next

- Connect a carrier or shipment-management API.
- Persist status changes and audit who made each update.
- Add real event timestamps and exception reasons.
- Add a map only when verified location coordinates are available.
- Add pagination for larger shipment volumes.
- Add role-based access and authentication.
- Add automated tests and CI checks.

## 12. Demo notes

Use the status tabs to review exceptions, search for `SHP-2047`, open a shipment row, and change its status from the Operations action section. The overview metrics and table update immediately.

All names, shipment IDs, routes, ETAs and events are fictional sample data created for this technical exercise.
