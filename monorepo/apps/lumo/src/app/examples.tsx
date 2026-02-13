import React from 'react';
import DataGridComponent from './data-grid';
import PieChartComponent from './pie-chart'; // Import PieChartComponent

export function ExamplesPage() {
  const mockData = [
    { id: 1, name: 'Alice', age: 30 },
    { id: 2, name: 'Bob', age: 25 },
    { id: 3, name: 'Charlie', age: 35 },
  ];

  const pieChartData = [
    { country: 'USA', hydro: 59.8, oil: 937.6, gas: 582.0, coal: 564.3, nuclear: 187.9 },
    { country: 'China', hydro: 74.2, oil: 308.6, gas: 35.1, coal: 956.9, nuclear: 11.3 },
  ];

  return (
    <div>
      <h1>DevExtreme Examples</h1>
      <div style={{ display: 'flex', justifyContent: 'space-around' }}>
        <div style={{ flex: 1, marginRight: '1rem' }}>
          <h2>Data Grid</h2>
          <DataGridComponent data={mockData} />
        </div>
        <div style={{ flex: 1 }}>
          <h2>Pie Chart</h2>
          <PieChartComponent data={pieChartData} />
        </div>
      </div>
    </div>
  );
}

export default ExamplesPage;
