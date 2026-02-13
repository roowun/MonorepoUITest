import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import ExamplesPage from './examples';
import React from 'react';

describe('ExamplesPage Layout', () => {
  it('should render DataGrid and PieChart side-by-side', () => {
    render(<ExamplesPage />);
    const dataGridElement = screen.getByText('Data Grid');
    const pieChartElement = screen.getByText('Pie Chart');

    expect(dataGridElement).toBeInTheDocument();
    expect(pieChartElement).toBeInTheDocument();

    // Assert that the parent container has flex display for side-by-side layout
    const parentContainer = dataGridElement.parentElement?.parentElement; // Get the div wrapping both
    expect(parentContainer).toHaveStyle('display: flex');
    expect(parentContainer).toHaveStyle('justify-content: space-around');
  });
});
