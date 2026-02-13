import React from 'react';
import DataGrid, { Column, FilterRow, Paging, Sorting } from 'devextreme-react/data-grid';

interface DataGridProps {
  data: { id: number; name: string; age: number }[];
}

export function DataGridComponent({ data }: DataGridProps) {
  return (
    <DataGrid
      dataSource={data}
      keyExpr="id"
      showBorders={true}
      repaintChangesOnly={true}
      columnAutoWidth={true}
    >
      <Paging defaultPageSize={10} />
      <Sorting mode="multiple" />
      <FilterRow visible={true} />

      <Column dataField="id" caption="ID" />
      <Column dataField="name" caption="Name" />
      <Column dataField="age" caption="Age" />
    </DataGrid>
  );
}

export default DataGridComponent;
