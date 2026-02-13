# Specification: DevExtreme Grid and Pie Chart Example

## 1. Overview
This track involves adding a new page to the Lumo application to showcase DevExtreme React components, specifically a data grid and a pie chart. These components will use static mock data and be styled using a customized Fluent UI Sass theme. The new page will be accessible via a dedicated navigation link. The grid and pie chart will be interconnected, allowing for dynamic updates between them.

## 2. Functional Requirements
- **FR1: New Navigation Link:**
  - A new link labeled "Examples" will be added to the main navigation bar of the Lumo application.
  - Clicking this link will navigate to a new page (referred to as "Page 2").
- **FR2: DevExtreme Components Display:**
  - "Page 2" will display a DevExtreme React Data Grid and a DevExtreme React Pie Chart.
  - Both components will display static, mock data.
  - The grid and pie chart will be displayed side-by-side, with each occupying half of the available page width.
- **FR3: Data Grid Interactivity:**
  - The Data Grid component will support basic filtering and sorting of data.
  - The Data Grid component will support basic filtering and sorting of data.
- **FR4: Pie Chart Interactivity:**
  - The Pie Chart component will display tooltips with detailed information when a user hovers over a segment.
- **FR5: Dynamic Updates:**
  - Changes in the grid's data (e.g., filtering, sorting) will dynamically update the data displayed in the pie chart.
  - Changes or selections in the pie chart will dynamically update the data displayed in the grid.
- **FR6: Theming and Styling:**
  - DevExtreme components will be styled using the Fluent UI Sass theme.
  - The Fluent UI Sass theme will be customized via Sass variables to match the project's core brand colors.
  - Tailwind CSS will continue to be used for general application styling outside of the DevExtreme components.

## 3. Non-Functional Requirements
- **NFR1: Responsiveness:** The new page and its components should be responsive and adapt gracefully to different screen sizes.

## 4. Acceptance Criteria
- AC1: The "Examples" link is present in the main navigation and navigates to "Page 2" when clicked.
- AC2: "Page 2" loads and displays both a DevExtreme Data Grid and a DevExtreme Pie Chart.
- AC3: Both the Data Grid and Pie Chart display static, mock data.
- AC4: The Data Grid can be filtered by at least one column.
- AC5: The Data Grid can be sorted by at least one column.
- AC6: Hovering over a segment of the Pie Chart displays a tooltip with relevant information.
- AC7: Filtering or sorting the Data Grid dynamically updates the data presented in the Pie Chart.
- AC8: Interacting with the Pie Chart (e.g., clicking a segment) dynamically updates the data in the Data Grid.
- AC9: The DevExtreme components on "Page 2" are visibly styled using the customized Fluent UI Sass theme.
- AC10: The overall layout of "Page 2" maintains a side-by-side arrangement for the grid and pie chart, each taking approximately half the width.

## 5. Out of Scope
- Dynamic data fetching for the DevExtreme components from a remote source.
- Full implementation of a custom design system beyond basic theming.
