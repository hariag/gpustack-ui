import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  buildSpec,
  clearDependents,
  detectEngine,
  parseUpload,
  recipeMatches,
  resolvePlan,
  savedRecipe,
  submitPlan,
  verifyPlacement
} from '../deployment';

const recipe = {
  id: 'r1',
  engine: 'vllm' as const,
  version: 'v1',
  name: 'token',
  owner_principal_id: 4,
  digest: 'a'.repeat(64),
  disabled: false,
  temporary: false,
  created_at: '2026-01-01'
};
const data = {
  name: 'llama',
  image: 'nvcr.io/nim/nvidia/vllm-model-free-nim:2.1.8',
  source: 'model_scope' as const,
  model: 'LLM-Research/llama',
  cluster_id: 1,
  replicas: 1,
  gpuIds: ['worker:cuda:4', 'worker:cuda:5'],
  category: 'llm',
  route: true,
  recipeMode: 'library' as const,
  recipeId: 'r1'
};

test('NIM image is independent of the source, engine, tag, and immutable recipe', () => {
  const result = buildSpec(data, recipe);
  assert.equal(result.image_name, data.image);
  assert.equal(result.source, 'model_scope');
  assert.equal(result.model_scope_model_id, data.model);
  assert.equal(result.huggingface_repo_id, undefined);
  assert.equal(result.backend, 'Custom');
  assert.equal(result.env.NIM_MODEL_PATH, '{{model_path}}');
  assert.equal(result.env.TOKENFLASH_NIM_MODE, 'vllm');
  assert.equal(result.env.TOKENFLASH_NIM_RECIPE_ID, 'r1');
  assert.equal(result.env.TOKENFLASH_NIM_RECIPE_SHA256, recipe.digest);
  assert.ok(!('NIM_CONFIG_FILE' in result.env));
  assert.ok(!JSON.stringify(result).includes('content'));
  assert.deepEqual(result.gpu_selector, {
    gpu_ids: data.gpuIds,
    gpus_per_replica: 2
  });
});
test('automatic scheduling must omit gpu_selector instead of sending a count-only selector', () => {
  for (const gpuIds of [undefined, []]) {
    const spec = buildSpec({ ...data, gpuIds }, recipe);
    assert.equal('gpu_selector' in spec, false);
  }
  assert.deepEqual(clearDependents({ cluster_id: 2 }).gpuIds, []);
});
test('manual NIM placement validates distinct CUDA devices and an integral per-replica count', () => {
  for (const gpuIds of [
    ['a:cuda:1', 'a:cuda:1'],
    ['a:cuda:4'],
    ['a:rocm:0', 'a:cuda:4']
  ]) {
    assert.throws(
      () => buildSpec({ ...data, replicas: 2, gpuIds }, recipe),
      /invalidDevices/
    );
  }
  const result = buildSpec({ ...data, replicas: 2 }, recipe);
  assert.equal(result.gpu_selector?.gpus_per_replica, 1);
});
test('a specific NIM profile belongs to one checkpoint and hardware plan', () => {
  const profile = 'a'.repeat(64);
  assert.equal(
    buildSpec({ ...data, profile }, recipe).env.NIM_MODEL_PROFILE,
    profile
  );
  assert.equal(buildSpec(data, recipe).env.NIM_MODEL_PROFILE, undefined);
  for (const bad of ['invalid profile', '../manifest.yaml', 'abc\nfoo']) {
    assert.throws(
      () => buildSpec({ ...data, profile: bad }, recipe),
      /invalidProfile/
    );
  }
  for (const key of [
    'image',
    'model',
    'source',
    'cluster_id',
    'gpuIds',
    'revision',
    'replicas'
  ]) {
    assert.ok('profile' in clearDependents({ [key]: undefined }));
  }
});
test('the optional vLLM auto profile memory fraction never overrides a recipe', () => {
  const auto = { ...data, recipeMode: 'auto' as const, memoryPercent: 40 };
  assert.equal(buildSpec(auto).env.NIM_KV_CACHE_PERCENT, '0.4');
  assert.equal(buildSpec(data, recipe).env.NIM_KV_CACHE_PERCENT, undefined);
  assert.throws(
    () => buildSpec({ ...auto, memoryPercent: 101 }),
    /invalidMemory/
  );
  assert.throws(
    () => buildSpec({ ...data, memoryPercent: 50 }, recipe),
    /invalidMemory/
  );
  assert.ok('memoryPercent' in clearDependents({ recipeMode: 'library' }));
});
test('source, cluster and runtime changes clear dependent choices', () => {
  assert.deepEqual(clearDependents({ source: 'local_path' }).model, undefined);
  assert.ok('model' in clearDependents({ source: 'local_path' }));
  assert.ok('recipeId' in clearDependents({ image: data.image }));
  assert.ok('recipeId' in clearDependents({ cluster_id: 2 }));
  const a = buildSpec(
    { ...data, source: 'huggingface', recipeMode: 'auto' },
    recipe
  );
  assert.equal(a.huggingface_repo_id, data.model);
  assert.equal(a.model_scope_model_id, undefined);
  assert.ok(!('TOKENFLASH_NIM_RECIPE_ID' in a.env));
});
test('public HF mirror deployment cannot silently fall back to a default branch or another host', () => {
  const hf = {
    ...data,
    source: 'huggingface' as const,
    hfEndpoint: 'https://hf-mirror.com'
  };
  assert.throws(() => buildSpec(hf, recipe), /invalidRevision/);
  const pinned = { ...hf, revision: 'a'.repeat(40) };
  assert.equal(
    buildSpec(pinned, recipe).env.TOKENFLASH_HF_ENDPOINT,
    hf.hfEndpoint
  );
  assert.throws(
    () => buildSpec({ ...pinned, hfEndpoint: 'https://invalid' }, recipe),
    /invalidModel/
  );
});
test('including another tenant, disabled, temporary or mismatched version in a library is forbidden', () => {
  assert.equal(recipeMatches(recipe, 'vllm', 4), true);
  assert.equal(recipeMatches(recipe, 'vllm', 8), false);
  assert.equal(recipeMatches({ ...recipe, temporary: true }, 'vllm', 4), false);
  for (const candidate of [
    undefined,
    { ...recipe, disabled: true },
    { ...recipe, engine: 'sglang' as const },
    { ...recipe, id: 'other' },
    { ...recipe, digest: 'short' }
  ]) {
    assert.throws(() => buildSpec(data, candidate));
  }
});
test('model-specific images reject external recipes, unpinned and misleading references are rejected', () => {
  const fixed = 'nvcr.io/nim/meta/llama-3.1-8b-instruct:2.1.8';
  assert.equal(detectEngine(fixed), 'dedicated');
  assert.equal(detectEngine(data.image.replace('vllm', 'sglang')), 'sglang');
  assert.throws(() => buildSpec({ ...data, image: fixed }, recipe));
  for (const image of [
    'nvcr.io.evil/nim/nvidia/vllm-model-free-nim:1',
    'nvcr.io/nim/nvidia/vllm-model-free-nim:latest',
    'nvcr.io/nim/nvidia/test',
    'nvcr.io/nim/test/abc:1 --x'
  ]) {
    assert.equal(detectEngine(image), undefined);
  }
  const result = buildSpec({
    ...data,
    image: fixed,
    recipeMode: 'auto',
    source: 'local_path',
    model: '/models/llama'
  });
  assert.equal(result.local_path, '/models/llama');
  assert.equal(result.env.TOKENFLASH_NIM_MODE, 'dedicated');
  assert.throws(() =>
    buildSpec({ ...data, model: 'https://not-a-repo/foo' }, recipe)
  );
  assert.throws(() =>
    buildSpec({ ...data, source: 'local_path', model: '../weights' }, recipe)
  );
});
test('disabled and changed versions, partial placement, errors and mismatched clusters block submission', () => {
  for (const ev of [
    { compatible: false },
    { compatible: true, error: true },
    { compatible: true, cluster_id: 4 },
    {
      compatible: true,
      placement_preview: { requested_replicas: 2, placeable_replicas: 1 }
    }
  ]) {
    assert.throws(() => verifyPlacement(ev, { ...data, replicas: 2 }));
  }
  verifyPlacement({ compatible: true, cluster_id: 1 }, data);
});
test('stale evaluation is cancelled before validation and temporary versions cannot replace explicit versions', async () => {
  let fetched = 0;
  const api = {
    load: async () => {
      fetched++;
      return recipe;
    },
    evaluate: async () => ({ compatible: true }),
    temporary: async () => ({ ...recipe, temporary: true })
  };
  assert.equal((await resolvePlan(data, 4, api, () => true)).recipe?.id, 'r1');
  assert.equal(fetched, 1);
  await assert.rejects(() => resolvePlan(data, 4, api, () => false));
  await assert.rejects(() => resolvePlan(data, 5, api, () => true));
  await assert.rejects(() =>
    resolvePlan(
      data,
      4,
      { ...api, load: async () => ({ ...recipe, temporary: true }) },
      () => true
    )
  );
});
test('commit pin follows the exact remote checkpoint and never a local folder', () => {
  const revision = 'a'.repeat(40);
  const pinned = { ...data, revision };
  assert.equal(
    buildSpec(pinned, recipe).env.TOKENFLASH_SOURCE_REVISION,
    revision
  );
  assert.throws(() => buildSpec({ ...pinned, revision: 'main' }, recipe));
  assert.ok('revision' in clearDependents({ model: 'owner/other' }));
  assert.ok('revision' in clearDependents({ source: 'local_path' }));
  assert.ok(
    !(
      'TOKENFLASH_SOURCE_REVISION' in
      buildSpec({ ...pinned, source: 'local_path', model: '/models/a' }, recipe)
        .env
    )
  );
});
test('fixed private mirrors work, no credential or latest tag is accepted', () => {
  assert.equal(
    detectEngine(
      'tgcr-gz.turing-agi.com/public/nim-base-container/vllm-model-free-nim:3.0.4'
    ),
    'vllm'
  );
  assert.equal(
    detectEngine(
      'tgcr-gz.turing-agi.com/public/nvidia/sglang-model-free-nim:2.1.9'
    ),
    'sglang'
  );
  const image = 'proxy.corp:5000/team/nim/nvidia/vllm-model-free-nim:2.1';
  assert.equal(detectEngine(image), 'vllm');
  assert.equal(
    detectEngine('10.0.0.8:8080/models/sglang-model-free-nim:2.0'),
    'sglang'
  );
  assert.equal(
    detectEngine('registry.local/team/llama@sha256:' + 'f'.repeat(64)),
    'dedicated'
  );
  for (const bad of [
    'registry.local/test',
    'registry.local/test:latest',
    'user:secret@registry.corp/test:2',
    'nvcr.io/not-nim/test:2',
    'hub.local/../test:2'
  ])
    assert.equal(detectEngine(bad), undefined);
});
test('save from deployment carries only a verified YAML snapshot from the current tenant', () => {
  const env = buildSpec(data, recipe).env;
  const record = { ...recipe, content: 'query: true' };
  assert.equal(savedRecipe(env, record, 4), record);
  assert.equal(savedRecipe(env, record, 1), undefined);
  assert.equal(
    savedRecipe(env, { ...record, digest: 'b'.repeat(64) }, 4),
    undefined
  );
  assert.equal(savedRecipe({}, record, 4), undefined);
  assert.equal(
    savedRecipe({ ...env, TOKENFLASH_NIM_MODE: 'sglang' }, record, 4),
    undefined
  );
});
test('temporary YAML is only saved after checking model input, and confirmation revalidates digest and scope', async () => {
  let saved = 0,
    created = 0;
  const temporary = async () => {
    saved++;
    return { ...recipe, temporary: true };
  };
  const input = {
    ...data,
    recipeMode: 'temporary' as const,
    content: 'engine: vllm'
  };
  const api = {
    temporary,
    load: async () => recipe,
    evaluate: async () => ({ compatible: true })
  };
  await assert.rejects(() =>
    resolvePlan({ ...input, model: 'bad' }, 4, api, () => true)
  );
  assert.equal(saved, 0);
  const plan = await resolvePlan(input, 4, api, () => true);
  assert.equal(saved, 1);
  const create = async () => {
    created++;
    return { id: 22 };
  };
  const selected = { ...recipe, temporary: true };
  for (const changed of [
    { ...selected, owner_principal_id: 5 },
    { ...selected, disabled: true },
    { ...selected, digest: 'f'.repeat(64) },
    { ...selected, engine: 'sglang' as const }
  ]) {
    await assert.rejects(() =>
      submitPlan(
        plan,
        4,
        async () => changed,
        create,
        () => true
      )
    );
  }
  let active = true;
  await assert.rejects(() =>
    submitPlan(
      plan,
      4,
      async () => {
        active = false;
        return selected;
      },
      create,
      () => active
    )
  );
  assert.equal(created, 0);
  assert.deepEqual(
    await submitPlan(
      plan,
      4,
      async () => selected,
      create,
      () => true
    ),
    { id: 22 }
  );
  assert.equal(created, 1);
});
test('recipe input accepts only bounded UTF-8 static YAML documents', async () => {
  assert.equal(
    await parseUpload(new File(['engine: ok'], 'model.yml')),
    'engine: ok'
  );
  for (const file of [
    new File(['x'], 'model.yaml.j2'),
    new File(['x'.repeat(1024 * 1024 + 1)], 'large.yml'),
    new File([new Uint8Array([0xff])], 'bad.yaml'),
    new File([''], 'empty.yaml')
  ]) {
    await assert.rejects(() => parseUpload(file));
  }
});
