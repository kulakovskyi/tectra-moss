import { WorkspaceSettings, WorkspaceSettingsDraft } from '@moss-api/settings';

export function toWorkspaceDraft(workspace: WorkspaceSettings): WorkspaceSettingsDraft {
  return {
    name: workspace.name,
    logo: workspace.logo,
    brandColor: workspace.brandColor,
    legalName: workspace.legalName,
    website: workspace.website,
    supportEmail: workspace.supportEmail,
    timeZone: workspace.timeZone,
    currency: workspace.currency,
    dateFormat: workspace.dateFormat,
  };
}
