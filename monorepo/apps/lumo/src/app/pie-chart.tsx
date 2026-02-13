import React from 'react';
import PieChart, {
  Series,
  Tooltip,
  Format,
  Legend,
  Export,
  Label,
  Connector,
} from 'devextreme-react/pie-chart';

interface PieChartProps {
  data: {
    country: string;
    hydro: number;
    oil: number;
    gas: number;
    coal: number;
    nuclear: number;
  }[];
  onDataChange?: (newData: any[]) => void; // Added onDataChange prop
}

export function PieChartComponent({ data, onDataChange }: PieChartProps) {
  const customizeTooltip = (arg: any) => {
    return {
      text: `${arg.argumentText}<br/>${arg.valueText}`,
    };
  };

  const onPointClick = (e: any) => {
    // This is where we would typically handle interaction (e.g., click)
    // and trigger onDataChange to update other components.
    // For now, it's a placeholder.
    // e.target.isSelected()
  };

  return (
    <PieChart
      id="pie-chart"
      dataSource={data}
      palette="Violet"
      title="Energy Structure"
      onPointClick={onPointClick} // Added onPointClick
    >
      <Series argumentField="country" valueField="oil">
        <Label visible={true}>
          <Connector visible={true} width={1} />
        </Label>
      </Series>
      <Export enabled={true} />
      <Tooltip enabled={true} customizeTooltip={customizeTooltip}>
        <Format type="percent" />
      </Tooltip>
      <Legend visible={true} /> {/* Added Legend for better understanding */}
    </PieChart>
  );
}

export default PieChartComponent;
