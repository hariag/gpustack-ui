export const loginCapabilities = [
  {
    icon: 'icon-gpu1',
    title: 'users.login.capabilities.compute',
    items: [
      'users.login.capabilities.management',
      'users.login.capabilities.scheduling',
      'users.login.capabilities.orchestration'
    ]
  },
  {
    icon: 'icon-models',
    title: 'users.login.capabilities.models',
    items: [
      'users.login.capabilities.deployment',
      'users.login.capabilities.evaluation',
      'users.login.capabilities.inference'
    ]
  },
  {
    icon: 'icon-alt-route',
    title: 'users.login.capabilities.operations',
    items: [
      'users.login.capabilities.access',
      'users.login.capabilities.billing',
      'users.login.capabilities.audit'
    ]
  }
] as const;
