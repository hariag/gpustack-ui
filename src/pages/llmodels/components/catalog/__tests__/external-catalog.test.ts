import assert from 'node:assert/strict';
import test from 'node:test';
import { detectEngine } from '../../nim-recipes/deployment';
import {
  catalogCategoryLabels,
  catalogCount,
  catalogImageLabel,
  catalogQuery,
  deploymentTarget,
  pinCatalogImage,
  sameArtifact,
  validateDeployment,
  type ExternalItem
} from '../external-catalog';

const hub: ExternalItem = {
  source: 'model_scope',
  id: 'org/model',
  repo_id: 'org/model',
  name: 'model',
  categories: ['llm']
};
const nim: ExternalItem = {
  source: 'nvcr',
  id: '12',
  name: 'demo',
  image_name: 'nvcr.io/nim/acme/example:2.1.7',
  backend: 'vLLM',
  backend_version: '2.1.7'
};

test('a tab change preserves search and category, resets pagination and keeps local-only query fields out of requests', () => {
  const filters = {
    search: 'Qwen',
    categories: 'llm',
    page: 4,
    perPage: 24,
    sort_by: 'ignored'
  };
  assert.deepEqual(catalogQuery({ ...filters, origin: 'builtin' }), {
    page: 4,
    perPage: 24,
    search: 'Qwen',
    categories: 'llm'
  });
  assert.deepEqual(
    catalogQuery({ ...filters, origin: 'model_scope', page: 1 }),
    {
      source: 'model_scope',
      page: 1,
      perPage: 24,
      search: 'Qwen',
      categories: 'llm'
    }
  );
  assert.deepEqual(catalogQuery({ origin: 'nvcr', page: 3, perPage: 24 }), {
    source: 'nvcr',
    page: 3,
    perPage: 24
  });
});
test('identically named repositories keep the exact provider and namespace through deployment', () => {
  for (const source of ['model_scope', 'huggingface'] as const) {
    const item = { ...hub, source };
    const target = deploymentTarget(item);
    assert.equal(target?.kind, 'repository');
    assert.equal(target.model.name, 'org/model');
    assert.equal(target.model.source, source);
    const repoField =
      source === 'model_scope' ? 'model_scope_model_id' : 'huggingface_repo_id';
    assert.ok(
      validateDeployment(target.model, { source, [repoField]: 'org/model' })
    );
    assert.equal(
      validateDeployment(target.model, { source, [repoField]: 'other/model' }),
      false
    );
    assert.equal(
      validateDeployment(target.model, {
        source: 'local_path',
        [repoField]: 'org/model'
      }),
      false
    );
  }
  assert.equal(deploymentTarget({ ...hub, repo_id: undefined }), undefined);
});
test('GGUF repositories require a selected file in the corresponding hub', () => {
  const target = deploymentTarget({
    ...hub,
    tags: ['GGUF'],
    revision: 'stable'
  });
  assert.equal(target?.kind, 'repository');
  assert.equal(target.model.isGGUF, true);
  assert.equal(target.model.revision, 'stable');
  const draft = { source: hub.source, model_scope_model_id: hub.repo_id };
  assert.equal(validateDeployment(target.model, draft), false);
  assert.equal(
    validateDeployment(target.model, {
      ...draft,
      huggingface_filename: 'first.gguf'
    }),
    false
  );
  assert.equal(
    validateDeployment(target.model, {
      ...draft,
      model_scope_file_path: 'Q4/file.gguf'
    }),
    true
  );
});
test('NVCR is pinned to the complete image reference, independent of the weight source', () => {
  const target = deploymentTarget(nim);
  assert.equal(target?.kind, 'nim');
  assert.deepEqual(target.image, {
    id: '12',
    name: 'demo',
    categories: [],
    image: nim.image_name,
    tag: '2.1.7',
    backend: 'vLLM',
    backendVersion: '2.1.7'
  });
  for (const image_name of [
    'nvcr.io/notnim/a:b',
    'nvcr.io.evil/nim/a:b',
    'nvcr.io/nim/a',
    'nvcr.io/nim/../a:tag',
    'nvcr.io/nim/a:tag --arg',
    'nvcr.io/nim/a@sha256:short'
  ]) {
    assert.equal(deploymentTarget({ ...nim, image_name }), undefined);
  }
  const digest = 'nvcr.io/nim/acme/example@sha256:' + 'a'.repeat(64);
  const pinned = deploymentTarget({ ...nim, image_name: digest });
  assert.equal(pinned?.kind, 'nim');
  assert.equal(pinned.image.image, digest);
});

test('an unclassified NIM passes an empty selection instead of assuming a language model', () => {
  const target = deploymentTarget({ ...nim, categories: ['unknown'] });
  assert.equal(target?.kind, 'nim');
  assert.deepEqual(target.image.categories, []);
  assert.deepEqual(
    catalogCategoryLabels(['unknown', 'embedding', 'embedding']),
    ['embedding']
  );
  assert.deepEqual(catalogCategoryLabels(['unknown']), []);
});

test('floating image references require a user-supplied fixed tag or SHA without changing the repository', () => {
  const repository = 'nvcr.io/nim/nvidia/cosmos3';
  for (const image_name of [
    repository,
    repository + ':latest',
    repository + ':LATEST'
  ]) {
    const target = deploymentTarget({ ...nim, image_name });
    assert.equal(target?.kind, 'version');
    assert.equal(target.repository, repository);
    for (const input of [
      'latest',
      'LATEST',
      '',
      '../other:1.0',
      '@sha256:123',
      '1.0@sha256:' + 'a'.repeat(64)
    ]) {
      assert.equal(pinCatalogImage(target, input), undefined);
    }
    for (const version of ['1.5.2', 'sha256:' + 'f'.repeat(64)]) {
      const fixed = pinCatalogImage(target, version);
      assert.equal(fixed?.kind, 'nim');
      assert.equal(
        fixed.image.image,
        repository + (version.startsWith('sha256:') ? '@' : ':') + version
      );
      assert.equal(detectEngine(fixed.image.image), 'dedicated');
    }
  }
});

test('unsupported Model-Free families never reach the NIM form, and a combined tag and digest pins the digest', () => {
  for (const ref of [
    'nvidia/model-free-nim-pb7:2.1.5-pb7.1.1',
    'nvidia/model-free-nim-pb6:latest',
    'org/name/extra:1'
  ]) {
    assert.equal(
      deploymentTarget({ ...nim, image_name: 'nvcr.io/nim/' + ref }),
      undefined
    );
  }
  const digest = 'sha256:' + '1'.repeat(64);
  const image_name = 'nvcr.io/nim/acme/example:1.0@' + digest;
  const target = deploymentTarget({ ...nim, image_name });
  assert.equal(target?.kind, 'nim');
  assert.equal(target.image.image, 'nvcr.io/nim/acme/example@' + digest);
  assert.equal(detectEngine(target.image.image), 'dedicated');
});

test('image labels retain the namespace and name even when a digest follows the tag', () => {
  const full = 'nvcr.io/nim/acme/model:1.2.3@sha256:' + 'a'.repeat(64);
  assert.deepEqual(catalogImageLabel(full), {
    namespace: 'acme',
    name: 'model',
    tag: '1.2.3',
    digest: 'sha256:' + 'a'.repeat(12),
    domestic: false
  });
  assert.equal(
    catalogImageLabel(
      'tgcr-gz.turing-agi.com.fake/public/nvidia/sglang-model-free-nim:2.1.9'
    ).domestic,
    false
  );
});

test('explicit TGC model-free references keep the distributor, repository and version', () => {
  for (const image_name of [
    'tgcr-gz.turing-agi.com/public/nim-base-container/vllm-model-free-nim:3.0.4',
    'tgcr-gz.turing-agi.com/public/nvidia/sglang-model-free-nim:2.1.9'
  ]) {
    const target = deploymentTarget({ ...nim, image_name });
    assert.equal(target?.kind, 'nim');
    assert.equal(target.image.image, image_name);
    assert.equal(
      deploymentTarget({
        ...nim,
        image_name: image_name.replace('.com/', '.com.invalid/')
      }),
      undefined
    );
    assert.equal(
      deploymentTarget({
        ...nim,
        image_name: image_name.replace('public/', 'other/')
      }),
      undefined
    );
  }
});

test('HF window totals never masquerade as a global count, and page 42 remains reachable', () => {
  assert.deepEqual(catalogCount('huggingface', 24, 25, 1, 2), { loaded: 24 });
  assert.deepEqual(catalogCount('huggingface', 984, 985, 41, 42), {
    loaded: 984
  });
  assert.deepEqual(catalogCount('huggingface', 999, 999, 42, 42), {
    loaded: 999
  });
  assert.deepEqual(catalogCount('huggingface', 19, 19, 1, 1), { total: 19 });
  assert.deepEqual(catalogCount('model_scope', 24, 25, 1, 2), { total: 25 });
});

test('unsupported task hints stay out of the draft and specialized NIMs preserve task identity', () => {
  const unknown = deploymentTarget({ ...hub, categories: ['unknown'] });
  assert.equal(unknown?.kind, 'repository');
  assert.deepEqual(unknown.model.categories, []);
  const embedding = deploymentTarget({ ...nim, categories: ['embedding'] });
  assert.equal(embedding?.kind, 'nim');
  assert.deepEqual(embedding.image.categories, ['embedding']);
});

test('the file selected in the catalog cannot be replaced during form evaluation', () => {
  const target = deploymentTarget({ ...hub, is_gguf: true });
  assert.equal(target?.kind, 'repository');
  const draft = {
    source: hub.source,
    model_scope_model_id: hub.repo_id,
    model_scope_file_path: 'Q4/file.gguf'
  };
  assert.equal(validateDeployment(target.model, draft, 'Q5/file.gguf'), false);
  assert.equal(validateDeployment(target.model, draft, 'Q4/file.gguf'), true);
});
test('a detail response cannot replace the requested artifact', () => {
  assert.ok(sameArtifact(hub, { ...hub, description: 'more' }));
  assert.equal(sameArtifact(hub, { ...hub, source: 'huggingface' }), false);
  assert.equal(sameArtifact(hub, { ...hub, repo_id: 'other/model' }), false);
  assert.equal(
    sameArtifact(nim, {
      ...nim,
      image_name: 'nvcr.io/nim/acme/example:latest'
    }),
    false
  );
});
