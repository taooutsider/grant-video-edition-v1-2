export type LicensedAssetKind = "music" | "sfx" | "stock-video" | "stock-image" | "font";

export type CommercialUseStatus = "allowed" | "restricted" | "unknown";

export type LicensedAsset = {
  id: string;
  kind: LicensedAssetKind;
  title: string;
  sourceName: string;
  sourceUrl: string;
  creator: string;
  license: string;
  attributionText: string;
  downloadedAt: string;
  localPath: string;
  commercialUse: CommercialUseStatus;
};

export type LicenseManifest = {
  jobId: string;
  createdAt: string;
  assets: LicensedAsset[];
};

export type LicenseIssueCode =
  | "ASSET_CREATOR_MISSING"
  | "ASSET_LICENSE_MISSING"
  | "ASSET_ATTRIBUTION_MISSING"
  | "COMMERCIAL_RIGHTS_UNKNOWN";

export type LicenseIssue = {
  assetId: string;
  code: LicenseIssueCode;
  message: string;
};

export type LicenseReport = {
  passed: boolean;
  issues: LicenseIssue[];
};

export const createEmptyLicenseManifest = (jobId: string): LicenseManifest => ({
  jobId,
  createdAt: new Date().toISOString(),
  assets: [],
});

export const validateLicenseManifest = (manifest: LicenseManifest): LicenseReport => {
  const issues: LicenseIssue[] = [];

  for (const asset of manifest.assets) {
    if (!asset.creator.trim()) {
      issues.push({
        assetId: asset.id,
        code: "ASSET_CREATOR_MISSING",
        message: `${asset.id} is missing creator metadata.`,
      });
    }

    if (!asset.license.trim()) {
      issues.push({
        assetId: asset.id,
        code: "ASSET_LICENSE_MISSING",
        message: `${asset.id} is missing license metadata.`,
      });
    }

    if (!asset.attributionText.trim()) {
      issues.push({
        assetId: asset.id,
        code: "ASSET_ATTRIBUTION_MISSING",
        message: `${asset.id} is missing attribution text.`,
      });
    }

    if (asset.commercialUse === "unknown") {
      issues.push({
        assetId: asset.id,
        code: "COMMERCIAL_RIGHTS_UNKNOWN",
        message: `${asset.id} has unknown commercial-use rights.`,
      });
    }
  }

  return {
    passed: issues.length === 0,
    issues,
  };
};
