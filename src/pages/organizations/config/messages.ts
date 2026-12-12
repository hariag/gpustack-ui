type OrganizationMessageFormatter = {
  formatMessage: (descriptor: { id: string }) => string;
};

export const organizationMessage = (
  intl: OrganizationMessageFormatter,
  key: string
) => intl.formatMessage({ id: `organizations.preview.${key}` });
