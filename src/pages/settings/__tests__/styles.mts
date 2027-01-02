import { mock } from 'node:test';

// Node doesn't load CSS Modules. Only stub styles, so the actual panels render.
for (const path of [
  '../alerts/alerts.module.less',
  '../ha/ha.module.less',
  '../../llmodels/components/catalog/catalog-sources.module.less'
]) {
  mock.module(new URL(path, import.meta.url).href, { defaultExport: {} });
}
