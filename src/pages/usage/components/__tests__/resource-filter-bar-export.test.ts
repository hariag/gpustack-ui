import assert from 'node:assert/strict';
import { test } from 'node:test';
import { buildResourceExportMenuItems } from '../export-menu';

test('preserves chart and table export items when no custom exportItems are passed', () => {
  const onChart = () => {};
  const onTable = () => {};
  const items = buildResourceExportMenuItems({
    onExportChart: onChart,
    onExportTable: onTable,
    chartLabel: 'Export Chart Data',
    tableLabel: 'Export Table Data'
  });

  assert.equal(items.length, 2);
  assert.equal(items[0].key, 'chart');
  assert.equal(items[0].onClick, onChart);
  assert.equal(items[1].key, 'table');
  assert.equal(items[1].onClick, onTable);
});

test('uses custom exportItems (e.g. CSV/XLSX) when provided', () => {
  const csvClick = () => {};
  const xlsxClick = () => {};
  const custom = [
    { key: 'csv', label: 'CSV', onClick: csvClick },
    { key: 'xlsx', label: 'XLSX', onClick: xlsxClick }
  ];
  const items = buildResourceExportMenuItems({
    onExportChart: () => {},
    onExportTable: () => {},
    exportItems: custom,
    chartLabel: 'Export Chart Data',
    tableLabel: 'Export Table Data'
  });

  assert.deepEqual(items, custom);
});

test('returns empty list when no export handlers are supplied', () => {
  const items = buildResourceExportMenuItems({
    chartLabel: 'Export Chart Data',
    tableLabel: 'Export Table Data'
  });
  assert.deepEqual(items, []);
});
