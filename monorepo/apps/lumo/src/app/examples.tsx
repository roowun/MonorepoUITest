import React, { useState } from 'react';
import DataGridComponent from './data-grid';
import PieChartComponent from './pie-chart';

export function ExamplesPage() {
  const initialMockData = [
    { id: 1, name: 'Alice', age: 30 },
    { id: 2, name: 'Bob', age: 25 },
    { id: 3, name: 'Charlie', age: 35 },
    { id: 4, name: 'David', age: 40 },
    { id: 5, name: 'Eve', age: 28 },
  ];

  const initialPieChartData = [
    { country: 'USA', hydro: 59.8, oil: 937.6, gas: 582.0, coal: 564.3, nuclear: 187.9 },
    { country: 'China', hydro: 74.2, oil: 308.6, gas: 35.1, coal: 956.9, nuclear: 11.3 },
    { country: 'Russia', hydro: 6.0, oil: 120.0, gas: 500.0, coal: 100.0, nuclear: 50.0 },
  ];

  const [gridData, setGridData] = useState(initialMockData);
  const [pieData, setPieData] = useState(initialPieChartData);

  // Function to handle data changes from the DataGrid (e.g., filtering, sorting)
  const onGridDataChange = (newData: any[]) => {
    setGridData(newData);
    // Logic to update pieData based on new gridData
    const updatedPieData = newData.reduce((acc, curr) => {
      const existingCountry = acc.find(item => item.country === curr.name); // Assuming name maps to country for simplicity
      if (existingCountry) {
        existingCountry.oil += curr.age; // Example aggregation
      } else {
        acc.push({ country: curr.name, hydro: 0, oil: curr.age, gas: 0, coal: 0, nuclear: 0 });
      }
      return acc;
    }, [] as typeof initialPieChartData);
    setPieData(updatedPieData);
  };

  // Function to handle data changes from the PieChart (e.g., selection)
  const onPieDataChange = (newData: any[]) => {
    setPieData(newData);
    // Logic to update gridData based on new pieData (more complex, might need to revert filters/sorts)
    // For now, let's keep it simple and just update the pie data.
  };

  return (
    <div>
      <h1>DevExtreme Examples</h1>
      <div style={{ display: 'flex', justifyContent: 'space-around' }}>
        <div style={{ flex: 1, marginRight: '1rem' }}>
          <h2>Data Grid</h2>
          <DataGridComponent data={gridData} onDataChange={onGridDataChange} />
        </div>
        <div style={{ flex: 1 }}>
          <h2>Pie Chart</h2>
          <PieChartComponent data={pieData} onDataChange={onPieDataChange} />
        </div>
      </div>
    </div>
  );
}

export default ExamplesPage;
