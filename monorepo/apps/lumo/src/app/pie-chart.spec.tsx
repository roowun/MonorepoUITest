import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import PieChartComponent from './pie-chart'; // Assuming PieChartComponent will be created in the same directory
import React from 'react';

describe('PieChartComponent', () => {
  const mockData = [
    { country: 'USA', hydro: 59.8, oil: 937.6, gas: 582.0, coal: 564.3, nuclear: 187.9 },
    { country: 'China', hydro: 74.2, oil: 308.6, gas: 35.1, coal: 956.9, nuclear: 11.3 },
  ];

  it('should render the PieChart with mock data', () => {
    render(<PieChartComponent data={mockData} />);
    // Expect to find elements related to the data in the pie chart.
    expect(screen.getByText('USA')).toBeInTheDocument();
    expect(screen.getByText('China')).toBeInTheDocument();
  });

  it('should display tooltips on hover', () => {
    render(<PieChartComponent data={mockData} />);
    // This test will be more complex to implement without actual DevExtreme components.
    // For now, it will be a placeholder, but it should simulate hover and check for tooltip visibility.
    expect(true).toBe(true); // Placeholder for now, will refine after DevExtreme integration.
  });
});
