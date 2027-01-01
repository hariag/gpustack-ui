import { categoryOptions } from '../../config/categories';
import type { CatalogItem } from '../../config/types';
import { detectEngine } from '../nim-recipes/deployment';

export type HubSource = 'model_scope' | 'huggingface';
export type ExternalSource = HubSource | 'nvcr';
export type CatalogSource = 'builtin' | ExternalSource;

export interface ExternalItem {
  id: string;
  source: ExternalSource;
  name: string;
  repo_id?: string | null;
  image_name?: string | null;
  tag?: string | null;
  backend?: string | null;
  backend_version?: string | null;
  author?: string | null;
  description?: string | null;
  categories?: string[];
  tags?: string[];
  license?: string | null;
  updated_at?: string | null;
  revision?: string | null;
  downloads?: number | null;
  likes?: number | null;
  is_gguf?: boolean;
}

export type CatalogRow =
  | { origin: 'builtin'; item: CatalogItem }
  | { origin: ExternalSource; item: ExternalItem };

export function catalogQuery({
  origin = 'builtin',
  page,
  perPage,
  search,
  categories
}: Global.SearchParams & { origin?: CatalogSource }) {
  const query = {
    page,
    perPage,
    ...(search?.trim() ? { search: search.trim() } : {}),
    ...(categories ? { categories } : {})
  };
  return origin === 'builtin' ? query : { ...query, source: origin };
}

// HF returns one look-ahead result, not a catalog-wide count. Its capped
// final window is still only the number of results loaded by this browser.
export function catalogCount(
  source: CatalogSource,
  loaded: number,
  total: number,
  page: number,
  totalPage: number
) {
  return source === 'huggingface' && (page < totalPage || total >= 999)
    ? { loaded }
    : { total };
}

export function sameArtifact(item: ExternalItem, detail: ExternalItem) {
  return (
    item.source === detail.source &&
    item.id === detail.id &&
    (item.source === 'nvcr'
      ? item.image_name === detail.image_name
      : item.repo_id === detail.repo_id)
  );
}

const imageReference =
  /^([^:@\s]+)(?::([\w][\w.-]{0,127}))?(?:@(sha256:[a-f0-9]{64}))?$/;
const nimRepository =
  /^nvcr\.io\/nim\/[a-z0-9]+(?:[._-]+[a-z0-9]+)*\/[a-z0-9]+(?:[._-]+[a-z0-9]+)*$/;
const distributorRepository =
  /^tgcr(?:-gz)?\.turing-agi\.com\/public\/(?:nim-base-container\/vllm-model-free-nim|nvidia\/sglang-model-free-nim)$/;

/** Only shorten references in the card. Copy always uses the original. */
export function catalogImageLabel(reference: string) {
  const [tagged, digest] = reference.split('@');
  const path = tagged.replace(/:[^/]+$/, '');
  const parts = path.split('/');
  return {
    domestic: distributorRepository.test(path),
    namespace: parts.at(-2),
    name: parts.at(-1),
    tag: reference.match(imageReference)?.[2],
    digest: digest?.slice(0, 19)
  };
}

export function catalogBlockReason(item: ExternalItem) {
  if (item.source !== 'nvcr') return 'catalog.hub.unavailable';
  const repo = item.image_name?.match(imageReference)?.[1];
  return repo &&
    nimRepository.test(repo) &&
    repo.split('/').pop()?.includes('model-free')
    ? 'catalog.hub.unsupportedFamily'
    : 'catalog.hub.invalidReference';
}

export function catalogCategoryLabels(categories?: string[]) {
  return [
    ...new Set(
      (categories || []).filter(
        (value) => value && value.toLowerCase() !== 'unknown'
      )
    )
  ];
}

export function deploymentTarget(item: ExternalItem) {
  const categories = (item.categories || []).filter((value) =>
    categoryOptions.some((option) => option.value === value)
  );
  if (item.source === 'nvcr') {
    const match = item.image_name?.match(imageReference);
    if (!match) return;
    const [original, repository, tag, digest] = match;
    if (
      !nimRepository.test(repository) &&
      !distributorRepository.test(repository)
    )
      return;
    if (!digest && (!tag || tag.toLowerCase() === 'latest')) {
      // Probe runtime support only. No version is selected without user input.
      if (!detectEngine(repository + ':0')) return;
      return { kind: 'version' as const, repository, item };
    }
    // Docker tag@digest identifies the digest. The runtime requires one
    // selector, so keep that exact digest even if the tag has since moved.
    const image = digest ? repository + '@' + digest : original;
    if (!detectEngine(image)) return;
    return {
      kind: 'nim' as const,
      image: {
        id: item.id,
        name: item.name,
        categories,
        image,
        tag: digest ? undefined : tag,
        backend: item.backend || undefined,
        backendVersion: item.backend_version || undefined
      }
    };
  }
  const name = item.repo_id;
  if (!name || !/^([\w-][\w.-]*\/)?[\w-][\w.-]*$/.test(name)) return;
  const isGGUF =
    item.is_gguf ??
    (item.tags?.some((t) => t.toLowerCase() === 'gguf') ||
      /\bgguf\b/i.test(name));
  return {
    kind: 'repository' as const,
    model: {
      name,
      id: name,
      source: item.source,
      revision: item.revision || undefined,
      categories,
      isGGUF
    }
  };
}

export type DeploymentTarget = NonNullable<ReturnType<typeof deploymentTarget>>;
export function mirrorBlocksFiles(
  target?: DeploymentTarget,
  endpoint?: string
) {
  return !!(
    endpoint &&
    target?.kind === 'repository' &&
    target.model.source === 'huggingface' &&
    target.model.isGGUF
  );
}

/** Keep the action and its explanation consistent on the card and in details. */
export function catalogDeploymentAction(
  item?: ExternalItem,
  hfEndpoint?: string
) {
  const target = item && deploymentTarget(item);
  if (mirrorBlocksFiles(target, hfEndpoint))
    return {
      target,
      disabled: true,
      caption: 'catalog.hub.hfMirrorFiles',
      hint: 'catalog.hub.hfMirrorFilesHint'
    };
  if (item && !target)
    return {
      target,
      disabled: true,
      caption: 'catalog.hub.notSupported',
      hint: catalogBlockReason(item)
    };
  const choose = target?.kind === 'version';
  return {
    target,
    disabled: false,
    caption: choose ? 'catalog.hub.chooseVersion' : 'common.button.deploy',
    hint: choose ? 'catalog.hub.versionHint' : undefined
  };
}

export type VersionRequest = Extract<DeploymentTarget, { kind: 'version' }>;
export function pinCatalogImage(target: VersionRequest, value: string) {
  const version = value.trim();
  if (!/^(?:[\w][\w.-]{0,127}|sha256:[a-f0-9]{64})$/.test(version)) return;
  const digest = version.startsWith('sha256:');
  const next = deploymentTarget({
    ...target.item,
    image_name: target.repository + (digest ? '@' : ':') + version,
    tag: digest ? null : version
  });
  return next?.kind === 'nim' ? next : undefined;
}
export type CatalogRepository = Extract<
  DeploymentTarget,
  { kind: 'repository' }
>['model'];

export function validateDeployment(
  model: CatalogRepository,
  draft: {
    source?: string;
    huggingface_repo_id?: string | null;
    huggingface_filename?: string | null;
    model_scope_model_id?: string | null;
    model_scope_file_path?: string | null;
  },
  selectedFile?: string
) {
  if (model.source !== draft.source) return false;
  const hf = model.source === 'huggingface';
  const repo = hf ? draft.huggingface_repo_id : draft.model_scope_model_id;
  const file = hf ? draft.huggingface_filename : draft.model_scope_file_path;
  return (
    repo === model.name &&
    (!model.isGGUF ||
      (!!file?.trim() && (!selectedFile || file === selectedFile)))
  );
}
