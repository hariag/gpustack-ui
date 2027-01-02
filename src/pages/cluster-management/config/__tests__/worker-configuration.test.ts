import { load } from 'js-yaml';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import en from '../../../../locales/en-US/clusters';
import ja from '../../../../locales/ja-JP/clusters';
import ko from '../../../../locales/ko-KR/clusters';
import zh from '../../../../locales/zh-CN/clusters';
import dockerSchema from '../worker-config.docker.json';
import kubernetesSchema from '../worker-config.kubernetes.json';
import {
  helmTemplate,
  workerPortIssue,
  workerSchema,
  workerTemplate
} from '../yaml-template';

for (const [language, messages] of Object.entries({ zh, en, ja, ko })) {
  const text = (key: string) => {
    const value = (messages as Record<string, string>)['clusters.yaml.' + key];
    assert.ok(value, language + ' missing ' + key);
    assert.doesNotMatch(value, /[\r\n]/);
    return value;
  };
  test(
    language +
      ' cluster templates are inert and keep the same working examples',
    () => {
      for (const kubernetes of [true, false]) {
        const template = workerTemplate(kubernetes, text);
        const network = template
          .split(text('network'))[1]
          .split(text('reserve'))[0];
        assert.match(network, /^# kv_transfer_ifname: "ens5f0"$/m);
        assert.match(network, /^# worker_port: 10150$/m);
        assert.match(network, /^# worker_metrics_port: 10151$/m);
        assert.equal(network.includes('service_discovery_name:'), kubernetes);
        assert.doesNotMatch(template, /enable_hf_|:dev\b/);
        for (const source of [template, helmTemplate(text)]) {
          assert.ok(
            source.split('\n').every((line) => !line || line.startsWith('# '))
          );
          assert.equal(load(source) ?? null, null);
        }
        const schema = workerSchema(
          kubernetes ? kubernetesSchema : dockerSchema,
          text
        );
        const fields = schema.properties;
        assert.deepEqual(fields.kv_transfer_ifname.type, ['string', 'null']);
        assert.equal(fields.system_reserved.properties.ram.type, 'integer');
        assert.equal(fields.system_reserved.properties.vram.type, 'integer');
        assert.equal(
          fields.worker_metrics_port.description,
          text('worker_metrics_port')
        );
        assert.deepEqual(fields.proxy_mode.enum, [
          'worker',
          'direct',
          'tunnel'
        ]);
        assert.ok(!('resources' in fields));
        assert.ok(!('gateway_concurrency' in fields));
        const example = load(
          template
            .split('\n')
            .filter((line) => /^# (?: {2})?[a-z_]+:/.test(line))
            .map((line) => line.slice(2))
            .join('\n')
        ) as Record<string, unknown>;
        assert.equal(workerPortIssue(example, kubernetes), undefined);
        assert.ok(Object.keys(example).every((key) => key in fields));
      }
    }
  );
}

test('worker ports include defaults, optional monitoring and mandatory Kubernetes service ports', () => {
  for (const kubernetes of [true, false]) {
    for (const invalid of [0, -1, 65536, 3.14, false, '10151', {}, []]) {
      for (const key of ['worker_port', 'worker_metrics_port']) {
        assert.equal(
          workerPortIssue({ [key]: invalid }, kubernetes),
          'invalidPort'
        );
      }
    }
    for (const config of [
      { worker_port: 10151 },
      { worker_metrics_port: 10150 },
      { worker_port: 9988, worker_metrics_port: 9988 }
    ]) {
      assert.equal(workerPortIssue(config, kubernetes), 'samePort');
    }
    for (const config of [
      {},
      { worker_port: 1, worker_metrics_port: 65535 },
      { worker_port: null, worker_metrics_port: undefined }
    ]) {
      assert.equal(workerPortIssue(config, kubernetes), undefined);
    }
    assert.equal(
      workerPortIssue(
        { disable_worker_metrics: true, worker_metrics_port: 10150 },
        kubernetes
      ),
      kubernetes ? 'samePort' : undefined
    );
  }
});
