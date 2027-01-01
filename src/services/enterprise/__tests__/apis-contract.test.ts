import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';
import ts from 'typescript';

interface RecordedCall {
  kind: 'request' | 'fetch';
  url: string;
  options: Record<string, any>;
}

function loadEnterpriseApis() {
  const source = readFileSync(new URL('../apis.ts', import.meta.url), 'utf8');
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
      esModuleInterop: true
    }
  });
  const calls: RecordedCall[] = [];
  const exports: any = {};
  runInNewContext(outputText, {
    exports,
    URL,
    FormData,
    fetch: async (url: string, options: Record<string, any>) => {
      calls.push({ kind: 'fetch', url, options });
      return {
        ok: true,
        status: 200,
        blob: async () => new Blob(['ok'])
      };
    },
    document: {
      createElement: () => ({
        click() {},
        remove() {},
        href: '',
        download: ''
      }),
      body: { appendChild() {} }
    },
    require: (id: string) => {
      if (id === '@umijs/max') {
        return {
          __esModule: true,
          request: async (url: string, options: Record<string, any>) => {
            calls.push({ kind: 'request', url, options });
            return { ok: true };
          }
        };
      }
      throw new Error(`Unexpected import: ${id}`);
    }
  });
  return { exports, calls };
}

test('enterprise request() helpers omit /v2 baseURL while fetch exports include /v2', async () => {
  const { exports, calls } = loadEnterpriseApis();
  await exports.queryCapabilities();
  await exports.queryBranding();
  await exports.queryBrandingSetting();
  await exports.updateBranding(3, { product_name: 'Acme' });
  await exports.addOrganizationMember(10, { principal_id: 7, role: 'owner' });
  await exports.addGroupMember(5, 9);
  await exports.updateUserGroup(5, { name: 'ml-team', description: 'ML' });
  await exports.queryAlertEvents(
    { page: 1, perPage: 10, status: 'firing' },
    { skipErrorHandler: true }
  );
  await exports.ldapLogin({ username: 'alice', password: 'secret' });

  const requestCalls = calls.filter((c) => c.kind === 'request');
  for (const call of requestCalls) {
    assert.equal(
      call.url.startsWith('/v2/'),
      false,
      `request() URL must not start with /v2/: ${call.url}`
    );
  }

  const plain = (v: unknown) => JSON.parse(JSON.stringify(v));
  assert.deepEqual(
    plain(
      requestCalls.find(
        (c) =>
          c.url === '/system/settings/branding' && c.options.method === 'PATCH'
      )?.options.data
    ),
    { expected_revision: 3, changes: { product_name: 'Acme' } }
  );
  assert.deepEqual(
    plain(
      requestCalls.find((c) => c.url === '/organizations/10/members')?.options
        .data
    ),
    { principal_ids: [7], role: 'owner' }
  );
  assert.deepEqual(
    plain(
      requestCalls.find((c) => c.url === '/groups/5/members')?.options.data
    ),
    { user_ids: [9] }
  );
  assert.deepEqual(
    plain(requestCalls.find((c) => c.url === '/groups/5')?.options.data),
    { name: 'ml-team', description: 'ML' }
  );
  assert.equal(
    requestCalls.find((c) => c.url === '/alerts/events')?.options
      .skipErrorHandler,
    true
  );
  assert.equal(
    requestCalls.some((c) => c.url === '/auth/ldap/login'),
    true
  );

  // Verify binary fetch exports keep the /v2 prefix
  const origCreate = globalThis.URL.createObjectURL;
  const origRevoke = globalThis.URL.revokeObjectURL;
  (globalThis.URL as any).createObjectURL = () => 'blob:test';
  (globalThis.URL as any).revokeObjectURL = () => {};
  try {
    await exports.queryAccessAudit({
      page: 2,
      perPage: 10,
      category: 'login',
      snapshot: 73
    });
    await exports.exportAccessAudit({
      format: 'xlsx',
      category: 'login',
      snapshot: 73
    });
    await exports.queryManagementAuditLogs({ page: 1 });
    await exports.queryManagementAuditMeta();
    await exports.exportManagementAudit({ format: 'csv' });
    await exports.exportBillingBreakdown({ format: 'csv' });
    await exports.exportBillingReport({ dimension: 'day', format: 'csv' });
    await exports.exportBillingInvoice(1, 'csv');
    await exports.exportResourceEvents({ format: 'csv' });
  } finally {
    globalThis.URL.createObjectURL = origCreate;
    globalThis.URL.revokeObjectURL = origRevoke;
  }
  const fetchCalls = calls.filter((c) => c.kind === 'fetch');
  assert.equal(fetchCalls.length, 6);
  const access = calls.find((c) => c.url === '/audit/access');
  assert.equal(access?.options.params.snapshot, 73);
  const file = fetchCalls.find((c) => c.url === '/v2/audit/access/export');
  assert.deepEqual(JSON.parse(file!.options.body), {
    format: 'xlsx',
    category: 'login',
    snapshot: 73
  });
  for (const path of ['/audit/management', '/audit/management/meta']) {
    assert.equal(
      calls.find((c) => c.url === path)?.options.params.operations,
      true
    );
  }
  const operations = fetchCalls.find(
    (c) => c.url === '/v2/audit/management/export'
  );
  assert.equal(JSON.parse(operations!.options.body).operations, true);
  for (const call of fetchCalls) {
    assert.ok(
      call.url.startsWith('/v2/'),
      `fetch() URL must start with /v2/: ${call.url}`
    );
  }
});

test('billing page uses backend-matching MeterTypeEnum and ReportDimension values', () => {
  const src = readFileSync(
    new URL('../../../pages/billing/index.tsx', import.meta.url),
    'utf8'
  );
  for (const dim of [
    'meter_type',
    'day',
    'model',
    'organization',
    'user',
    'api_key',
    'cost_center'
  ]) {
    assert.ok(src.includes(`'${dim}'`), `Missing report dimension: ${dim}`);
  }
  assert.equal(src.includes("'date',\n"), false);
  const tariffs = readFileSync(
    new URL('../../../pages/billing/tariffs.ts', import.meta.url),
    'utf8'
  );
  assert.match(src, /METER_TYPES/);
  for (const meter of [
    'machine_uptime',
    'model_request',
    'token_prompt',
    'token_completion',
    'token_cached_prompt',
    'media_image',
    'media_video_second',
    'media_audio_second',
    'media_tts_char',
    'gpu_instance_sku',
    'storage_sku'
  ]) {
    assert.ok(tariffs.includes(`'${meter}'`), `Missing meter type: ${meter}`);
  }
  assert.equal(src.includes("'prompt_token'"), false);
  assert.equal(src.includes("'completion_token'"), false);
});

test('organizations page calls /clusters without /v2 prefix', () => {
  const src = readFileSync(
    new URL('../../../pages/organizations/index.tsx', import.meta.url),
    'utf8'
  );
  assert.equal(src.includes("request<any>('/v2/clusters'"), false);
  assert.ok(src.includes("request<any>('/clusters'"));
});
