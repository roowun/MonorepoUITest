import React from 'react';
import DataGrid, { Column, FilterRow, Paging, Sorting, Scrolling } from 'devextreme-react/data-grid'; // Added Scrolling

interface DataGridProps {
  data: { id: number; name: string; age: number }[];
  onDataChange?: (newData: any[]) => void; // Added onDataChange prop
}

export function DataGridComponent({ data, onDataChange }: DataGridProps) {
  // Event handlers for data changes (filtering, sorting)
  const onDataGridContentReady = (e: any) => {
    // This event fires after data is loaded and rendered.
    // We can potentially use this to get the current filtered/sorted data
    // and pass it to onDataChange, but DevExtreme might have specific data change events.
    // For now, keeping it simple.
  };

  return (
    <DataGrid
      dataSource={data}
      keyExpr="id"
      showBorders={true}
      repaintChangesOnly={true}
      columnAutoWidth={true}
      onContentReady={onDataGridContentReady} // Added onContentReady
    >
      <Paging defaultPageSize={10} />
      <Scrolling mode="virtual" /> {/* Added virtual scrolling for performance */}
      <Sorting mode="multiple" />
      <FilterRow visible={true} />

      <Column dataField="id" caption="ID" />
      <Column dataField="name" caption="Name" />
      <Column dataField="age" caption="Age" />
    </DataGrid>
  );
}

export default DataGridComponent;
