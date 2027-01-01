export interface ResourceExportMenuItem {
  key: string;
  label: any;
  onClick?: () => void;
}

export function buildResourceExportMenuItems({
  onExportChart,
  onExportTable,
  exportItems,
  chartLabel,
  tableLabel
}: {
  onExportChart?: () => void;
  onExportTable?: () => void;
  exportItems?: ResourceExportMenuItem[];
  chartLabel: any;
  tableLabel: any;
}): ResourceExportMenuItem[] {
  if (exportItems && exportItems.length > 0) {
    return exportItems;
  }
  const items: ResourceExportMenuItem[] = [];
  if (onExportChart) {
    items.push({
      key: 'chart',
      label: chartLabel,
      onClick: onExportChart
    });
  }
  if (onExportTable) {
    items.push({
      key: 'table',
      label: tableLabel,
      onClick: onExportTable
    });
  }
  return items;
}
