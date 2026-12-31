import { modelCategoriesMap } from '../../llmodels/config/categories';
import { isDecisionServiceType } from '../../maas-provider/config/providers';

type SourceGroup = {
  value: string | number;
  providerType?: unknown;
};

type ProviderTarget = { provider_id?: number | null } | null | undefined;

export const isDecisionOnlyRoute = (categories?: string[] | null): boolean =>
  Array.isArray(categories) &&
  categories.length > 0 &&
  categories.every((category) => category === modelCategoriesMap.decision);

export type ProviderTargetCategoryIssue = 'incompatible' | 'unresolved';

// Apply the same policy used by the option list to the stored targets. A
// category edit changes the selectable list, not the saved row. Never delete
// that row implicitly: require an explicit replacement or removal on save.
// Check the fallback pointer as well as the ordinary rows since the formatter
// may retain an orphan pointer as a target in the outgoing payload.
export const providerTargetCategoryIssue = (
  categories: string[] | null | undefined,
  sources: SourceGroup[],
  targets: ProviderTarget[],
  fallback?: ProviderTarget
): ProviderTargetCategoryIssue | undefined => {
  if (isDecisionOnlyRoute(categories)) {
    return undefined;
  }
  let unresolved = false;
  for (const target of [...targets, fallback]) {
    if (target?.provider_id == null) {
      continue;
    }
    const source = sources.find(({ value }) => value === target.provider_id);
    if (!source || source.providerType == null) {
      // A fetch error or incomplete source list must not silently certify an
      // unavailable provider. Other, already resolved targets stay intact.
      unresolved = true;
    } else if (isDecisionServiceType(source.providerType)) {
      return 'incompatible';
    }
  }
  return unresolved ? 'unresolved' : undefined;
};

// The target Form.Item always reads these values from the current form store,
// rather than a Form.useWatch snapshot from the previous render.
export const providerTargetCategoryValidationKey = (
  getFieldValue: (field: 'categories' | 'fallback_target') => any,
  sources: SourceGroup[],
  targets: ProviderTarget[]
): string | undefined => {
  const issue = providerTargetCategoryIssue(
    getFieldValue('categories'),
    sources,
    targets,
    getFieldValue('fallback_target')
  );
  return issue === 'incompatible'
    ? 'routes.form.target.categoryIncompatible'
    : issue === 'unresolved'
      ? 'routes.form.target.providerUnavailable'
      : undefined;
};
