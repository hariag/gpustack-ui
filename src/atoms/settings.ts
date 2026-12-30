import type { AssistantModel } from '@/components/assistant/api';
import { COLOR_PRIMARY } from '@/config/theme';
import { nsLocal, nsLocalJSONStorage } from '@gpustack/core-ui/utils';
import { atom } from 'jotai';
import { atomWithStorage } from 'jotai/utils';
import { resolveUserSettings, type UserSettings } from './user-preferences';

export const defaultSettings: UserSettings = {
  theme: 'light',
  mode: 'auto',
  isDarkTheme: false,
  colorPrimary: COLOR_PRIMARY,
  collapsed: false,
  hideAddResourceModal: false
};

export const getStorageUserSettings = () => {
  if (typeof window === 'undefined') return defaultSettings;
  try {
    const savedSettings = JSON.parse(nsLocal.get('userSettings') || '{}');
    return resolveUserSettings(defaultSettings, savedSettings);
  } catch {
    return defaultSettings;
  }
};

export const userSettingsAtom = atomWithStorage<UserSettings>(
  'userSettings',
  {
    ...getStorageUserSettings()
  },
  nsLocalJSONStorage
);

export const userSettingsHelperAtom = atom(
  (get) => resolveUserSettings(defaultSettings, get(userSettingsAtom)),
  (get, set, update: Partial<UserSettings>) => {
    set(
      userSettingsAtom,
      resolveUserSettings(defaultSettings, {
        ...get(userSettingsAtom),
        ...update
      })
    );
  }
);
export const hideModalTemporarilyAtom = atom<boolean>(false);

export const collapsedMenuGroupsAtom = atomWithStorage<string[]>(
  'collapsedMenuGroups',
  ['*'],
  nsLocalJSONStorage,
  { getOnInit: true }
);

export const assistantModelsAtom = atomWithStorage<
  Record<string, AssistantModel>
>('assistantModels', {}, nsLocalJSONStorage, { getOnInit: true });

export const assistantToolRoundsAtom = atomWithStorage<Record<string, unknown>>(
  'assistantToolRounds',
  {},
  nsLocalJSONStorage,
  { getOnInit: true }
);

export const assistantContextMessagesAtom = atomWithStorage<
  Record<string, number>
>('assistantContextMessages', {}, nsLocalJSONStorage, { getOnInit: true });
