import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import DataGrid from './data-grid'; // Assuming DataGrid component will be created in the same directory

describe('DataGrid', () => {
  const mockData = [
    { id: 1, name: 'Alice', age: 30 },
    { id: 2, name: 'Bob', age: 25 },
    { id: 3, name: 'Charlie', age: 35 },
  ];

  it('should render the DataGrid with mock data', () => {
    render(<DataGrid data={mockData} />);
    // Expecting to find elements related to the data, e.g., names or ages.
    // This test will likely fail initially as the component is not yet implemented.
    expect(screen.getByText('Alice')).toBeInTheDocument();
    expect(screen.getByText('Bob')).toBeInTheDocument();
    expect(screen.getByText('Charlie')).toBeInTheDocument();
  });

  it('should support filtering the data', () => {
    render(<DataGrid data={mockData} />);
    // This test will fail initially as filtering is not implemented.
    // It should simulate a filter action and check the updated rows.
    // Example: type 'A' in a filter input and check if only 'Alice' row is displayed.
    expect(screen.getByText('Alice')).toBeInTheDocument();
    expect(screen.queryByText('Bob')).not.toBeInTheDocument();
  });

  it('should support sorting the data', () => {
    render(<DataGrid data={mockData} />);
    // This test will fail initially as sorting is not implemented.
    // It should simulate a sort action (e.g., clicking a header) and check the order of rows.
    // Example: click on 'age' header to sort ascending and check if Bob appears before Alice.
    const ageColumnHeader = screen.getByText('Age');
    // Simulate click on age header (this part is conceptual as we don't have the actual UI elements yet)
    // expect(screen.getByText('Bob')).closest('tr').toBeBefore(screen.getByText('Alice'));
    expect(true).toBe(false); // Placeholder to ensure failure
  });
});
