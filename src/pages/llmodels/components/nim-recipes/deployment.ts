import type {
  DeploymentFields,
  Evaluation,
  PlanServices,
  Recipe,
  RecipeDocument,
  Runtime
} from './types';

const imagePattern =
  /^([a-z0-9][a-z0-9.-]*(?::\d{1,5})?)\/(?:[a-z0-9][a-z0-9._-]*\/)*([a-z0-9][a-z0-9._-]*)(?::([\w][\w.-]{0,127})|@sha256:[0-9a-f]{64})$/;
const repoPattern = /^[\w-][\w.-]*\/[\w-][\w.-]*$/;

export class NimError extends Error {}
function requireValid(valid: unknown, key: string): asserts valid {
  if (!valid) throw new NimError(key);
}

export function detectEngine(image?: string): Runtime | undefined {
  const result = image?.match(imagePattern);
  if (!result || result[3]?.toLowerCase() === 'latest') return;
  const registry = result[1];
  if (registry === 'nvcr.io') {
    if (!/^nvcr\.io\/nim\/[^/]+\/[^/]+$/.test(image!)) return;
  } else if (
    !/[.:]/.test(registry) ||
    registry.startsWith('nvcr.io.') ||
    registry.includes('..')
  )
    return;
  if (result[2] === 'vllm-model-free-nim') return 'vllm';
  if (result[2] === 'sglang-model-free-nim') return 'sglang';
  if (result[2].includes('model-free')) return;
  return 'dedicated';
}

export function clearDependents(
  changed: Partial<DeploymentFields>
): Partial<DeploymentFields> {
  const cleared: Partial<DeploymentFields> = {};
  if ('cluster_id' in changed) cleared.gpuIds = [];
  if (
    [
      'image',
      'model',
      'source',
      'revision',
      'gpuIds',
      'cluster_id',
      'replicas'
    ].some((k) => k in changed)
  )
    cleared.profile = undefined;
  if ('recipeMode' in changed || 'image' in changed)
    cleared.memoryPercent = undefined;
  if ('source' in changed) cleared.model = undefined;
  if ('source' in changed || 'model' in changed) cleared.revision = undefined;
  if ('image' in changed) cleared.recipeMode = 'auto';
  if (
    ['source', 'cluster_id', 'image', 'recipeMode'].some((k) => k in changed)
  ) {
    cleared.recipeId = undefined;
    cleared.content = undefined;
  }
  return cleared;
}

export function recipeMatches(
  recipe: Recipe,
  engine: Runtime | undefined,
  owner: number | null
) {
  return (
    !recipe.disabled &&
    !recipe.temporary &&
    recipe.engine === engine &&
    recipe.owner_principal_id === owner
  );
}

export function savedRecipe(
  env: Record<string, string>,
  doc: RecipeDocument,
  owner: number | null
) {
  if (
    doc.owner_principal_id !== owner ||
    env.TOKENFLASH_NIM_MODE !== doc.engine ||
    env.TOKENFLASH_NIM_RECIPE_ID !== doc.id ||
    env.TOKENFLASH_NIM_RECIPE_SHA256 !== doc.digest
  )
    return;
  return doc;
}

export function buildSpec(data: DeploymentFields, recipe?: Recipe) {
  const image = data.image.trim();
  const engine = detectEngine(image);
  requireValid(engine, 'invalidImage');
  const target = data.model.trim();
  const ids = data.gpuIds ?? [];
  const perReplica = ids.length / data.replicas;
  if (ids.length) {
    const counts = new Map<string, number>();
    for (const id of ids) {
      const worker = /^(.+):cuda:\d+$/.exec(id)?.[1];
      requireValid(worker, 'invalidDevices');
      counts.set(worker, (counts.get(worker) ?? 0) + 1);
    }
    requireValid(
      Number.isInteger(perReplica) &&
        perReplica >= 1 &&
        new Set(ids).size === ids.length &&
        [...counts.values()].every((n) => n % perReplica === 0),
      'invalidDevices'
    );
  }
  const local = data.source === 'local_path';
  requireValid(
    local
      ? /^\/[^\0\r\n]+$/.test(target) && !target.split('/').includes('..')
      : repoPattern.test(target) && !/^nvcr\.io\//i.test(target),
    'invalidModel'
  );
  const env: Record<string, string> = {
    TOKENFLASH_NIM_MODE: engine,
    NIM_MODEL_PATH: '{{model_path}}'
  };
  const profile = data.profile?.trim();
  if (data.hfEndpoint) {
    requireValid(
      data.source === 'huggingface' &&
        data.hfEndpoint === 'https://hf-mirror.com',
      'invalidModel'
    );
    requireValid(data.revision?.trim(), 'invalidRevision');
    env.TOKENFLASH_HF_ENDPOINT = data.hfEndpoint;
  }
  if (profile) {
    requireValid(
      /^[A-Za-z0-9][A-Za-z0-9_.+-]{0,255}$/.test(profile),
      'invalidProfile'
    );
    env.NIM_MODEL_PROFILE = profile;
  }
  if (data.memoryPercent != null) {
    requireValid(
      engine === 'vllm' &&
        data.recipeMode === 'auto' &&
        Number.isInteger(data.memoryPercent) &&
        data.memoryPercent > 0 &&
        data.memoryPercent <= 100,
      'invalidMemory'
    );
    env.NIM_KV_CACHE_PERCENT = String(data.memoryPercent / 100);
  }
  if (!local && data.revision?.trim()) {
    requireValid(
      /^[0-9a-f]{40}$/i.test(data.revision.trim()),
      'invalidRevision'
    );
    env.TOKENFLASH_SOURCE_REVISION = data.revision.trim().toLowerCase();
  }
  if (data.recipeMode !== 'auto') {
    requireValid(
      engine !== 'dedicated' &&
        recipe &&
        !recipe.disabled &&
        recipe.engine === engine &&
        /^[a-f0-9]{64}$/.test(recipe.digest),
      'invalidRecipe'
    );
    requireValid(
      data.recipeMode === 'temporary'
        ? recipe.temporary
        : !recipe.temporary && recipe.id === data.recipeId,
      'invalidRecipe'
    );
    env.TOKENFLASH_NIM_RECIPE_ID = recipe.id;
    env.TOKENFLASH_NIM_RECIPE_SHA256 = recipe.digest;
  }
  const sourceFields: {
    local_path?: string;
    model_scope_model_id?: string;
    huggingface_repo_id?: string;
  } = local
    ? { local_path: target }
    : data.source === 'model_scope'
      ? { model_scope_model_id: target }
      : { huggingface_repo_id: target };
  return {
    name: data.name.trim(),
    cluster_id: data.cluster_id,
    image_name: image,
    backend: 'Custom' as const,
    source: data.source,
    ...sourceFields,
    categories: [data.category],
    replicas: data.replicas,
    ...(ids.length
      ? { gpu_selector: { gpu_ids: ids, gpus_per_replica: perReplica } }
      : {}),
    cpu_offloading: false,
    enable_model_route: data.route,
    distributed_inference_across_workers: false,
    env
  };
}

export type NimSpec = ReturnType<typeof buildSpec>;

export function verifyPlacement(result: Evaluation, data: DeploymentFields) {
  const placement = result.placement_preview;
  requireValid(
    result.compatible &&
      !result.error &&
      !result.error_message &&
      (result.cluster_id == null || result.cluster_id === data.cluster_id),
    'incompatible'
  );
  requireValid(
    !placement ||
      (placement.requested_replicas === data.replicas &&
        placement.placeable_replicas >= data.replicas),
    'capacity'
  );
}

export async function resolvePlan(
  data: DeploymentFields,
  owner: number | null,
  api: PlanServices,
  current: () => boolean
) {
  requireValid(current(), 'stale');
  // Reject invalid input before writing a private snapshot.
  buildSpec({ ...data, recipeMode: 'auto' });
  const engine = detectEngine(data.image.trim());
  let recipe: Recipe | undefined;
  if (data.recipeMode === 'library') {
    requireValid(data.recipeId, 'invalidRecipe');
    recipe = await api.load(data.recipeId);
    requireValid(recipeMatches(recipe, engine, owner), 'invalidRecipe');
  } else if (data.recipeMode === 'temporary') {
    requireValid(
      engine && engine !== 'dedicated' && data.content?.trim(),
      'invalidRecipe'
    );
    recipe = await api.temporary({
      engine,
      content: data.content!,
      temporary: true,
      name: 'nim-temp',
      version: Date.now().toString()
    });
    requireValid(recipe.owner_principal_id === owner, 'invalidRecipe');
  }
  requireValid(current(), 'stale');
  const spec = buildSpec(data, recipe);
  const evaluation = await api.evaluate(spec);
  requireValid(current(), 'stale');
  verifyPlacement(evaluation, data);
  return { recipe, spec, evaluation };
}

export type Plan = Awaited<ReturnType<typeof resolvePlan>>;

export async function submitPlan(
  plan: Plan,
  owner: number | null,
  load: PlanServices['load'],
  create: (spec: NimSpec) => Promise<{ id: number }>,
  current: () => boolean
) {
  requireValid(current(), 'stale');
  if (plan.recipe) {
    const original = plan.recipe;
    const doc = await load(original.id);
    requireValid(
      doc.id === original.id &&
        !doc.disabled &&
        doc.owner_principal_id === owner &&
        doc.digest === original.digest &&
        doc.engine === original.engine &&
        doc.temporary === original.temporary,
      'invalidRecipe'
    );
  }
  requireValid(current(), 'stale');
  return create(plan.spec);
}

export async function parseUpload(file: File) {
  requireValid(
    /\.ya?ml$/i.test(file.name) && file.size > 0 && file.size <= 1024 * 1024,
    'invalidFile'
  );
  let content = '';
  try {
    content = new TextDecoder('utf-8', { fatal: true }).decode(
      await file.arrayBuffer()
    );
  } catch {
    throw new NimError('invalidFile');
  }
  requireValid(content.trim() && !content.includes('\0'), 'invalidFile');
  return content;
}
