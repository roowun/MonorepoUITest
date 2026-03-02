# Tech Stack

## Programming Language
The primary programming language for the monorepo will be TypeScript, leveraging its strong typing capabilities for enhanced code quality, maintainability, and scalability in a large enterprise environment.

## Monorepo Management
Nx will be utilized as the monorepo management tool. Its powerful features and robust tooling will streamline the development, testing, and deployment of applications and libraries within the monorepo, with excellent support for React.

## Styling
In the 'Lumo' application, styling will be managed using PostCSS with `@tailwindcss/postcss`. This approach enables seamless integration of Sass-compiled DevExtreme styles alongside Tailwind CSS, providing a unified and efficient styling pipeline. The Tailwind CSS version has been upgraded to v4.

## Data Fetching and State Management
For React applications within the monorepo, data fetching will be handled by React Query (TanStack Query), which offers advanced caching, background refetching, and error handling for server-side data. Local client-side state management will be implemented using Zustand, known for its simplicity and performance.

## Testing Framework and Strategy
The testing strategy will involve Vitest for unit and integration testing, React Testing Library for component testing, and Playwright for end-to-end testing, ensuring comprehensive test coverage across the monorepo.
