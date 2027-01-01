import { JSDOM } from 'jsdom';
import assert from 'node:assert/strict';
import { mock, test } from 'node:test';
import { act, createElement, forwardRef, useImperativeHandle } from 'react';
import { createRoot } from 'react-dom/client';

let deployment: any;
let fileProps: any;
let selectButton: any;
let revisionSwitch: any;
let distributed = true;
const changed = mock.fn();
const commit = 'b'.repeat(40);
let revision: string | null = commit;
let mirror = '';
let feedback: any;
mock.module(new URL('../hf-endpoint.ts', import.meta.url).href, {
  namedExports: {
    getPublicHFEndpoint: () => mirror,
    usePublicHFEndpoint: () => mirror
  }
});
const queryDetail = mock.fn(async (item: any) => ({ ...item, revision }));
const error = mock.fn();
const moduleMock = (file: string, exports: any) =>
  mock.module(new URL(file, import.meta.url).href, exports);
mock.module('@umijs/max', {
  namedExports: { useIntl: () => ({ formatMessage: ({ id }: any) => id }) }
});
mock.module('@tokenflash/core-ui', {
  namedExports: {
    GSDrawer: ({ children, footer }: any) =>
      createElement('div', null, children, footer)
  }
});
mock.module('antd', {
  namedExports: {
    Form: {
      useWatch: () => distributed,
      useFormInstance: () => ({
        setFieldValue(key: string, value: boolean) {
          assert.equal(key, 'distributed_inference_across_workers');
          distributed = value;
        },
        getFieldsValue: () => ({
          distributed_inference_across_workers: distributed
        })
      })
    },
    Switch: (props: any) => {
      revisionSwitch = props;
      return null;
    },
    Typography: { Text: ({ children }: any) => children },
    Alert: (props: any) => {
      feedback = props;
      return null;
    },
    Spin: () => null,
    Flex: ({ children }: any) => children,
    Button: (props: any) => {
      if (props.type === 'primary') selectButton = props;
      return null;
    },
    message: { error }
  }
});
moduleMock('../../../apis/external-catalog.ts', {
  namedExports: { queryExternalItem: queryDetail }
});
moduleMock('../../../config/form-context.ts', {
  namedExports: { useFormContext: () => ({ onValuesChange: changed }) }
});
moduleMock('../../../../../config/index.ts', {
  namedExports: { PageAction: { CREATE: 'create' } }
});
moduleMock('../../../hooks/index.ts', {
  namedExports: {
    useSelectModel: () => ({
      onSelectModel: (model: any, { source }: any) => ({
        source,
        name: 'model',
        [source === 'huggingface'
          ? 'huggingface_repo_id'
          : 'model_scope_model_id']: model.name
      })
    })
  }
});
moduleMock('../../../hooks/use-form-initial-values.ts', {
  defaultExport: () => ({
    getClusterList: async () => [],
    clustersLoaded: true,
    clusterList: [{ value: 3 }]
  })
});
moduleMock('../../deployment/deploy-modal.tsx', {
  defaultExport: (props: any) => {
    deployment = props;
    revisionSwitch = undefined;
    return props.snapshot?.control || null;
  }
});
moduleMock('../../model-source/hf-model-file.tsx', {
  defaultExport: forwardRef((props: any, ref) => {
    fileProps = props;
    useImperativeHandle(ref, () => ({
      fetchModelFiles: () => props.onSelectFile({ fakeName: 'Q3/model.gguf' })
    }));
    return null;
  })
});
const { default: RepositoryDeployment } =
  await import('../repository-deployment.tsx');

for (const source of ['model_scope', 'huggingface']) {
  test(
    'the ' +
      source +
      ' drawer uses the selected GGUF file and never a new search result',
    async () => {
      const dom = new JSDOM('<div id="root"></div>');
      Object.assign(globalThis, {
        window: dom.window,
        document: dom.window.document,
        IS_REACT_ACT_ENVIRONMENT: true
      });
      const root = createRoot(document.getElementById('root')!);
      const onSubmit = mock.fn(async () => {});
      const model = {
        source,
        name: 'issuer/model',
        id: 'issuer/model',
        isGGUF: true,
        categories: ['llm'],
        revision: 'abc'
      };
      try {
        deployment = undefined;
        await act(async () =>
          root.render(
            createElement(RepositoryDeployment, {
              model,
              onCancel: () => {},
              onSubmit
            })
          )
        );
        assert.equal(deployment, undefined);
        assert.equal(fileProps.selectedModel.name, model.name);
        assert.equal(fileProps.modelSource, source);
        await act(async () =>
          fileProps.onSelectFile({ fakeName: 'Q4/model.gguf' })
        );
        await act(async () => selectButton.onClick());
        assert.equal(deployment.deploymentType, 'modelFiles');
        assert.equal(deployment.snapshot, undefined);
        assert.equal(deployment.source, source);
        assert.equal(deployment.clusterList[0].value, 3);
        const fileKey =
          source === 'model_scope'
            ? 'model_scope_file_path'
            : 'huggingface_filename';
        const repoKey =
          source === 'model_scope'
            ? 'model_scope_model_id'
            : 'huggingface_repo_id';
        assert.equal(deployment.initialValues[repoKey], 'issuer/model');
        assert.equal(deployment.initialValues[fileKey], 'Q4/model.gguf');
        assert.deepEqual(deployment.initialValues.categories, ['llm']);
        await deployment.onOk({
          ...deployment.initialValues,
          [fileKey]: 'Q3/model.gguf'
        });
        assert.equal(onSubmit.mock.callCount(), 0);
        await deployment.onOk({ ...deployment.initialValues });
        assert.equal(onSubmit.mock.callCount(), 1);
      } finally {
        await act(async () => root.unmount());
        dom.window.close();
      }
    }
  );
}

test('mirrored GGUF is distinguished from a retryable revision failure and cannot submit files', async () => {
  const dom = new JSDOM('<div id="root"></div>');
  Object.assign(globalThis, {
    window: dom.window,
    document: dom.window.document,
    IS_REACT_ACT_ENVIRONMENT: true
  });
  const root = createRoot(document.getElementById('root')!);
  const onSubmit = mock.fn(async () => {});
  const render = async (id: string, isGGUF = false) => {
    feedback = deployment = fileProps = undefined;
    await act(async () =>
      root.render(
        createElement(RepositoryDeployment, {
          model: {
            id,
            name: id,
            source: 'huggingface',
            isGGUF,
            categories: []
          },
          onCancel: () => {},
          onSubmit
        })
      )
    );
  };
  try {
    mirror = 'https://hf-mirror.com';
    const queries = queryDetail.mock.callCount();
    await render('org/files', true);
    assert.equal(queryDetail.mock.callCount(), queries);
    assert.equal(feedback.description, 'catalog.hub.hfMirrorFilesHint');
    assert.equal(deployment, undefined);
    assert.equal(fileProps, undefined);
    queryDetail.mock.mockImplementationOnce(async (item) => ({
      ...item,
      revision: commit,
      is_gguf: true
    }));
    await render('org/discovered');
    assert.equal(feedback.description, 'catalog.hub.hfMirrorFilesHint');
    assert.equal(deployment, undefined);
    revision = null;
    await render('org/retry');
    assert.equal(feedback.title, 'catalog.hub.hfMirrorRevisionError');
    assert.equal(deployment, undefined);
    revision = commit;
    await act(async () => feedback.action.props.onClick());
    assert.equal(
      deployment.snapshot.delivery.TOKENFLASH_SOURCE_REVISION,
      commit
    );
    await deployment.onOk({
      ...deployment.initialValues,
      huggingface_filename: 'one.gguf'
    });
    assert.equal(onSubmit.mock.callCount(), 0);
    assert.equal(
      error.mock.calls.at(-1)?.arguments[0],
      'catalog.hub.hfMirrorFilesHint'
    );
  } finally {
    revision = commit;
    mirror = '';
    await act(async () => root.unmount());
    dom.window.close();
  }
});

test('locking uses only the detail commit, is opt-in, enforces a single node per replica and clears across hubs', async () => {
  const dom = new JSDOM('<div id="root"></div>');
  Object.assign(globalThis, {
    window: dom.window,
    document: dom.window.document,
    IS_REACT_ACT_ENVIRONMENT: true
  });
  const root = createRoot(document.getElementById('root')!);
  const onSubmit = mock.fn(async (_draft: any) => {});
  const render = async (source: string, name = 'issuer/model') => {
    const model = {
      source,
      name,
      id: name,
      isGGUF: false,
      categories: ['llm', 'decision', 'llm'],
      revision: 'a'.repeat(40)
    };
    await act(async () =>
      root.render(
        createElement(RepositoryDeployment, {
          model,
          onCancel: () => {},
          onSubmit
        })
      )
    );
  };
  try {
    for (const source of ['model_scope', 'huggingface']) {
      revision = commit;
      distributed = true;
      await render(source);
      assert.equal(queryDetail.mock.calls.at(-1)?.arguments[0].source, source);
      assert.deepEqual(deployment.initialValues.categories, [
        'llm',
        'decision'
      ]);
      assert.equal(revisionSwitch.checked, false);
      assert.ok(document.body.textContent?.includes(commit));
      const draft = {
        ...deployment.initialValues,
        distributed_inference_across_workers: true,
        env: { DEBUG: '1' },
        replicas: 2
      };
      await deployment.onOk(draft);
      assert.deepEqual(onSubmit.mock.calls.at(-1)?.arguments[0], draft);
      const before = onSubmit.mock.callCount();
      await deployment.onOk({
        ...draft,
        env: { TOKENFLASH_SOURCE_REVISION: 'a'.repeat(40) }
      });
      assert.equal(onSubmit.mock.callCount(), before);
      await act(async () => revisionSwitch.onChange(true));
      assert.equal(revisionSwitch.checked, true);
      assert.equal(deployment.snapshot.locked, true);
      assert.equal(distributed, false);
      assert.equal(
        changed.mock.calls.at(-1)?.arguments[1]
          .distributed_inference_across_workers,
        false
      );
      for (const conflict of [
        { roles: [{}] },
        { disaggregation: {} },
        { lora_list: [{}] },
        { speculative_config: { enabled: true } },
        { model_scope_file_path: 'weights.safetensors' },
        { huggingface_filename: 'weights.safetensors' }
      ]) {
        await deployment.onOk({ ...draft, ...conflict });
      }
      assert.equal(onSubmit.mock.callCount(), before);
      await deployment.onOk(draft);
      assert.deepEqual(onSubmit.mock.calls.at(-1)?.arguments[0], {
        ...draft,
        distributed_inference_across_workers: false,
        env: { DEBUG: '1', TOKENFLASH_SOURCE_REVISION: commit }
      });
      assert.deepEqual(draft.env, { DEBUG: '1' });
      // A backend change may re-register the cross-node switch at its default.
      await render(source);
      distributed = true;
      await render(source);
      assert.equal(distributed, false);
      await act(async () => revisionSwitch.onChange(false));
      await deployment.onOk(draft);
      assert.deepEqual(onSubmit.mock.calls.at(-1)?.arguments[0], draft);
      await act(async () => revisionSwitch.onChange(true));
    }
    await render('huggingface', 'issuer/second');
    assert.equal(revisionSwitch.checked, false);
    mirror = 'https://hf-mirror.com';
    await render('huggingface', 'issuer/public');
    assert.equal(revisionSwitch.disabled, true);
    assert.equal(deployment.snapshot.locked, true);
    const delivery = {
      TOKENFLASH_HF_ENDPOINT: mirror,
      TOKENFLASH_SOURCE_REVISION: commit
    };
    assert.deepEqual(deployment.snapshot.delivery, delivery);
    await deployment.onOk(deployment.initialValues);
    assert.deepEqual(onSubmit.mock.calls.at(-1)?.arguments[0].env, delivery);
    const calls = onSubmit.mock.callCount();
    mirror = '';
    await deployment.onOk(deployment.initialValues);
    assert.equal(onSubmit.mock.callCount(), calls);
    for (const invalid of ['main', 'a'.repeat(39), 'z'.repeat(40), null]) {
      revision = invalid;
      await render('huggingface', 'issuer/' + invalid);
      assert.equal(deployment.snapshot, undefined);
    }
    let finish!: (item: any) => void;
    queryDetail.mock.mockImplementationOnce(
      () => new Promise<any>((resolve) => (finish = resolve))
    );
    await render('huggingface', 'issuer/delayed');
    const delayed = queryDetail.mock.calls.at(-1)!.arguments as any[];
    assert.equal(deployment.snapshot, undefined);
    await render('model_scope', 'issuer/delayed');
    assert.equal(delayed[1].aborted, true);
    await act(async () => finish({ ...delayed[0], revision: commit }));
    assert.equal(deployment.snapshot, undefined);
    queryDetail.mock.mockImplementationOnce(async () => {
      throw new Error('Detail unavailable');
    });
    await render('model_scope', 'issuer/offline');
    assert.equal(deployment.snapshot, undefined);
    await deployment.onOk(deployment.initialValues);
    assert.deepEqual(
      onSubmit.mock.calls.at(-1)?.arguments[0],
      deployment.initialValues
    );
  } finally {
    await act(async () => root.unmount());
    dom.window.close();
  }
});
