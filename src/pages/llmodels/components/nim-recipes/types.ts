export type Engine = 'vllm' | 'sglang';
export type Runtime = Engine | 'dedicated';
export type Source = 'model_scope' | 'huggingface' | 'local_path';

export interface RecipeDraft {
  name: string;
  version: string;
  engine: Engine;
  content: string;
  description?: string;
  temporary?: boolean;
}

export interface Recipe extends Omit<RecipeDraft, 'content'> {
  id: string;
  owner_principal_id: number | null;
  digest: string;
  created_at: string;
  disabled: boolean;
}

export type RecipeDocument = Recipe & { content: string };

export interface NimImage {
  id: string;
  image: string;
  tag?: string;
  categories?: string[];
  name: string;
  backend?: string;
  backendVersion?: string;
}

export interface DeploymentFields {
  name: string;
  image: string;
  source: Source;
  model: string;
  revision?: string;
  hfEndpoint?: string;
  profile?: string;
  memoryPercent?: number;
  cluster_id: number;
  replicas: number;
  gpuIds?: string[];
  category: string;
  route: boolean;
  recipeMode: 'auto' | 'library' | 'temporary';
  recipeId?: string;
  content?: string;
}

export interface Evaluation {
  compatible: boolean;
  cluster_id?: number;
  error?: boolean | null;
  error_message?: string | null;
  compatibility_messages?: string[];
  scheduling_messages?: string[];
  validation_warnings?: string[] | null;
  placement_preview?: {
    requested_replicas: number;
    placeable_replicas: number;
    instances?: {
      workers: { worker_name: string; gpu_indexes?: number[] | null }[];
    }[];
  } | null;
}

export type PlanServices = {
  load: (id: string) => Promise<Recipe>;
  temporary: (input: RecipeDraft) => Promise<Recipe>;
  evaluate: (spec: import('./deployment').NimSpec) => Promise<Evaluation>;
};

export interface DeployProps {
  open: boolean;
  image?: NimImage;
  preset?: Recipe;
  onSuccess: (model: { id: number }) => void;
  onCancel: () => void;
}
