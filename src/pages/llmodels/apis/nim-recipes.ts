import { request } from '@umijs/max';
import type {
  Recipe,
  RecipeDocument,
  RecipeDraft
} from '../components/nim-recipes/types';

const path = '/nim-recipes';
const options = { skipErrorHandler: true };

export function listRecipes(signal?: AbortSignal) {
  return request<{ items: Recipe[]; owner_principal_id: number }>(path, {
    method: 'GET',
    signal,
    ...options
  });
}

export function loadRecipe(id: string, signal?: AbortSignal) {
  return request<RecipeDocument>(path + '/' + encodeURIComponent(id), {
    method: 'GET',
    signal,
    ...options
  });
}

export function validateRecipe(data: RecipeDraft) {
  return request<RecipeDocument>(path + '/validate', {
    method: 'POST',
    data,
    ...options
  });
}

export function publishRecipe(data: RecipeDraft) {
  return request<RecipeDocument>(path, { method: 'POST', data, ...options });
}

export function toggleRecipe(id: string, disabled: boolean) {
  return request<Recipe>(path + '/' + encodeURIComponent(id), {
    method: 'PUT',
    data: { disabled },
    ...options
  });
}

export function importRecipeURL(url: string, signal?: AbortSignal) {
  return request<{ content: string; sha256: string }>(
    '/model-catalog/external/recipe-import',
    { method: 'POST', data: { url }, signal, ...options }
  );
}
