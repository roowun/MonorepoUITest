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
}

export function PieChartComponent({ data }: PieChartProps) {
  const customizeTooltip = (arg: any) => {
    return {
      text: `${arg.argumentText}<br/>${arg.valueText}`,
    };
  };

  return (
    <PieChart
      id="pie-chart"
      dataSource={data}
      palette="Violet"
      title="Energy Structure"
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
    </PieChart>
  );
}

export default PieChartComponent;
