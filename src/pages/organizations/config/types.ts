export type OrgRole = 'owner' | 'member';
export type Organization = {
  id: number;
  name: string | null;
  display_name: string | null;
  description: string | null;
  is_personal: boolean;
  is_platform: boolean;
};
export type MyOrganization = { organization: Organization; role: OrgRole };
export type OrganizationMember = {
  principal_id: number;
  principal_kind: 'user' | 'group';
  principal_name: string | null;
  principal_display_name: string | null;
  role: OrgRole | null;
};
export type OrganizationPage = { items: Organization[]; total: number };
export type PreviewActor = { id: number; isAdmin: boolean };
export type PreviewScope =
  | { kind: 'landing' }
  | { kind: 'personal' }
  | { kind: 'organization'; id: number; panel: 'overview' | 'members' }
  | { kind: 'invalid' };

export type PreviewData = {
  mine: MyOrganization[];
  page?: OrganizationPage;
  organization?: Organization;
  role?: OrgRole;
  members?: OrganizationMember[];
};
