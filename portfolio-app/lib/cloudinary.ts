import { cacheLife, cacheTag } from "next/cache";

export type PortfolioPhoto = {
  id: string;
  alt: string;
  caption: string | null;
  width: number;
  height: number;
  thumbnailUrl: string;
  fullUrl: string;
  category: string | null;
  tags: string[];
  createdAt: string;
};

export type CloudinaryGalleryResult =
  | { status: "ok"; photos: PortfolioPhoto[]; categories: string[] }
  | { status: "unconfigured"; missing: string[] }
  | { status: "error"; message: string };

type CloudinarySearchResource = {
  public_id: string;
  format?: string;
  version?: number;
  width?: number;
  height?: number;
  created_at?: string;
  asset_folder?: string;
  folder?: string;
  display_name?: string;
  tags?: string[];
  context?: {
    custom?: {
      alt?: string;
      caption?: string;
    };
  };
};

type CloudinarySearchResponse = {
  resources?: CloudinarySearchResource[];
  next_cursor?: string;
  error?: { message?: string };
};

const MAX_PAGES = 5; // Up to 2,500 images (500 per page)

function buildCloudinaryUrl(
  cloudName: string,
  publicId: string,
  version: number | undefined,
  transformation: string
): string {
  const encodedPublicId = publicId
    .split("/")
    .map((segment) => encodeURIComponent(segment))
    .join("/");
  const versionSegment = version ? `/v${version}` : "";
  return `https://res.cloudinary.com/${encodeURIComponent(cloudName)}/image/upload/${transformation}${versionSegment}/${encodedPublicId}`;
}

function isStarterSample(resource: CloudinarySearchResource): boolean {
  const id = resource.public_id.toLowerCase();
  const folder = (resource.asset_folder ?? resource.folder ?? "").toLowerCase();
  return (
    id === "sample" ||
    id.startsWith("samples/") ||
    id.startsWith("cld-sample") ||
    folder === "samples" ||
    folder.startsWith("samples/")
  );
}

function isCameraFilename(name: string): boolean {
  return /^(dsc|img|pxl|mvimg|dji)[_-]?\d+/i.test(name.trim());
}

function formatReadableName(raw: string): string {
  const base = raw.split("/").pop() ?? raw;
  return base.replace(/[-_]+/g, " ").trim();
}

function extractCategory(
  resource: CloudinarySearchResource,
  baseFolder: string
): string | null {
  const rawFolder = (resource.asset_folder ?? resource.folder ?? "")
    .replace(/^\/+|\/+$/g, "")
    .trim();

  if (!rawFolder) return null;

  if (baseFolder) {
    if (rawFolder.toLowerCase() === baseFolder.toLowerCase()) return null;
    const prefix = `${baseFolder.toLowerCase()}/`;
    if (rawFolder.toLowerCase().startsWith(prefix)) {
      const relative = rawFolder.slice(prefix.length).split("/")[0];
      return relative ? formatReadableName(relative) : null;
    }
    return null;
  }

  const topSegment = rawFolder.split("/")[0];
  return topSegment ? formatReadableName(topSegment) : null;
}

function matchesFolder(
  resource: CloudinarySearchResource,
  baseFolder: string
): boolean {
  if (!baseFolder) return true;
  const target = baseFolder.toLowerCase();
  const folder = (resource.asset_folder ?? resource.folder ?? "")
    .replace(/^\/+|\/+$/g, "")
    .toLowerCase();
  const publicId = resource.public_id.replace(/^\/+/, "").toLowerCase();

  return (
    folder === target ||
    folder.startsWith(`${target}/`) ||
    publicId.startsWith(`${target}/`)
  );
}

const PREFERRED_CATEGORY_ORDER = ["studio", "outdoor profile", "events"];

function sortCategories(categories: string[]): string[] {
  return [...categories].sort((a, b) => {
    const indexA = PREFERRED_CATEGORY_ORDER.indexOf(a.toLowerCase());
    const indexB = PREFERRED_CATEGORY_ORDER.indexOf(b.toLowerCase());
    const rankA = indexA === -1 ? Number.MAX_SAFE_INTEGER : indexA;
    const rankB = indexB === -1 ? Number.MAX_SAFE_INTEGER : indexB;
    if (rankA !== rankB) return rankA - rankB;
    return a.localeCompare(b);
  });
}

export async function getCloudinaryPhotos(): Promise<CloudinaryGalleryResult> {
  "use cache";
  cacheTag("cloudinary-photos");

  const cloudName = process.env.CLOUDINARY_CLOUD_NAME?.trim() ?? "";
  const apiKey = process.env.CLOUDINARY_API_KEY?.trim() ?? "";
  const apiSecret = process.env.CLOUDINARY_API_SECRET?.trim() ?? "";
  const baseFolder = (process.env.CLOUDINARY_FOLDER ?? "")
    .trim()
    .replace(/^\/+|\/+$/g, "");

  const missing: string[] = [];
  if (!cloudName) missing.push("CLOUDINARY_CLOUD_NAME");
  if (!apiKey) missing.push("CLOUDINARY_API_KEY");
  if (!apiSecret) missing.push("CLOUDINARY_API_SECRET");

  if (missing.length > 0) {
    cacheLife("seconds");
    return { status: "unconfigured", missing };
  }

  if (!/^[a-zA-Z0-9_-]+$/.test(cloudName)) {
    cacheLife("seconds");
    return {
      status: "error",
      message: "CLOUDINARY_CLOUD_NAME contains invalid characters.",
    };
  }

  const authHeader = `Basic ${Buffer.from(`${apiKey}:${apiSecret}`).toString("base64")}`;
  const endpoint = `https://api.cloudinary.com/v1_1/${encodeURIComponent(cloudName)}/resources/search`;

  try {
    const collected: CloudinarySearchResource[] = [];
    let nextCursor: string | undefined;

    for (let page = 0; page < MAX_PAGES; page++) {
      const body: Record<string, unknown> = {
        expression: "resource_type:image",
        sort_by: [{ created_at: "desc" }],
        max_results: 500,
        with_field: ["context", "tags"],
      };
      if (nextCursor) body.next_cursor = nextCursor;

      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          Authorization: authHeader,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(10_000),
      });

      const payload = (await response.json()) as CloudinarySearchResponse;

      if (!response.ok) {
        cacheLife("seconds");
        return {
          status: "error",
          message:
            payload.error?.message ??
            `Cloudinary responded with HTTP ${response.status}.`,
        };
      }

      if (payload.resources) collected.push(...payload.resources);
      if (!payload.next_cursor) break;
      nextCursor = payload.next_cursor;
    }

    const filtered = collected.filter((resource) => {
      if (!resource.public_id) return false;
      if (!baseFolder && isStarterSample(resource)) return false;
      return matchesFolder(resource, baseFolder);
    });

    const photos: PortfolioPhoto[] = filtered.map((resource) => {
      const customAlt = resource.context?.custom?.alt?.trim();
      const customCaption = resource.context?.custom?.caption?.trim();
      const displaySource = resource.display_name ?? resource.public_id;
      const readableName = formatReadableName(displaySource);
      const showReadableCaption =
        Boolean(readableName) && !isCameraFilename(readableName);

      const caption = customCaption || (showReadableCaption ? readableName : null);
      const alt = customAlt || caption || "Portfolio photograph";

      return {
        id: resource.public_id,
        alt,
        caption,
        width: resource.width && resource.width > 0 ? resource.width : 1200,
        height: resource.height && resource.height > 0 ? resource.height : 1600,
        thumbnailUrl: buildCloudinaryUrl(
          cloudName,
          resource.public_id,
          resource.version,
          "f_auto,q_auto:good,w_900,c_limit"
        ),
        fullUrl: buildCloudinaryUrl(
          cloudName,
          resource.public_id,
          resource.version,
          "f_auto,q_auto:best,w_2200,c_limit"
        ),
        category: extractCategory(resource, baseFolder),
        tags: resource.tags ?? [],
        createdAt: resource.created_at ?? "",
      };
    });

    const categories = sortCategories(
      Array.from(
        new Set(
          photos
            .map((photo) => photo.category)
            .filter((category): category is string => Boolean(category))
        )
      )
    );

    cacheLife({
      stale: 60, // 1 min client cache
      revalidate: 60, // refresh in background from Cloudinary after 1 min
      expire: 3600,
    });
    return { status: "ok", photos, categories };
  } catch (error) {
    cacheLife("seconds");
    return {
      status: "error",
      message:
        error instanceof Error
          ? error.message
          : "Unable to connect to Cloudinary right now.",
    };
  }
}
