import { NextResponse } from "next/server";
import ImageKit, { toFile } from "@imagekit/nodejs";
import { getAdminUser } from "@/lib/auth";
import { imagekit } from "@/lib/supabase/config";

export const runtime = "nodejs";

const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif", "image/avif"];
const VIDEO_TYPES = ["video/mp4", "video/webm", "video/quicktime"];

const MIME_TO_KIND = {
  "image/jpeg": "jpeg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
  "image/avif": "avif",
  "video/mp4": "mp4",
  "video/webm": "webm",
  "video/quicktime": "quicktime",
};

const startsWith = (bytes, signature) =>
  bytes.length >= signature.length && signature.every((byte, index) => bytes[index] === byte);

function detectFileKind(bytes) {
  if (startsWith(bytes, [0xff, 0xd8, 0xff])) return "jpeg";
  if (startsWith(bytes, [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) return "png";
  if (startsWith(bytes, [0x47, 0x49, 0x46, 0x38, 0x37, 0x61]) || startsWith(bytes, [0x47, 0x49, 0x46, 0x38, 0x39, 0x61])) {
    return "gif";
  }
  if (
    bytes.length >= 12 &&
    bytes.toString("latin1", 0, 4) === "RIFF" &&
    bytes.toString("latin1", 8, 12) === "WEBP"
  ) {
    return "webp";
  }
  if (startsWith(bytes, [0x1a, 0x45, 0xdf, 0xa3])) {
    const head = bytes.toString("latin1").toLowerCase();
    return head.includes("webm") ? "webm" : null;
  }
  if (bytes.length >= 12 && bytes.toString("latin1", 4, 8) === "ftyp") {
    const declaredSize = bytes.readUInt32BE(0);
    const end = declaredSize >= 16 && declaredSize <= bytes.length ? declaredSize : bytes.length;
    const brands = [];
    for (let offset = 8; offset + 4 <= end; offset += 4) {
      brands.push(bytes.toString("latin1", offset, offset + 4));
    }
    if (brands.includes("avif") || brands.includes("avis")) return "avif";
    if (brands.includes("qt  ")) return "quicktime";
    return "mp4";
  }
  if (bytes.length >= 8) {
    const box = bytes.toString("latin1", 4, 8);
    if (["moov", "mdat", "wide", "free", "skip"].includes(box)) return "quicktime";
  }
  return null;
}

function matchesDeclaredType(mime, kind) {
  if (!kind) return false;
  if (mime === "video/mp4" || mime === "video/quicktime") {
    return kind === "mp4" || kind === "quicktime";
  }
  return MIME_TO_KIND[mime] === kind;
}

export async function POST(request) {
  const admin = await getAdminUser();
  if (!admin) return NextResponse.json({ ok: false, error: "Unauthorized." }, { status: 401 });

  if (!imagekit.privateKey) {
    return NextResponse.json({ ok: false, error: "ImageKit is not configured. Add IMAGEKIT_PRIVATE_KEY to .env." }, { status: 503 });
  }

  let form;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid upload request." }, { status: 400 });
  }

  const file = form.get("file");
  if (!file || typeof file === "string" || typeof file.arrayBuffer !== "function") {
    return NextResponse.json({ ok: false, error: "Choose a file to upload." }, { status: 400 });
  }

  const mime = String(file.type || "").toLowerCase().split(";")[0].trim();
  const isImage = IMAGE_TYPES.includes(mime);
  const isVideo = VIDEO_TYPES.includes(mime);
  if (!isImage && !isVideo) {
    return NextResponse.json({ ok: false, error: "Unsupported file type. Upload JPG, PNG, WebP, GIF, AVIF, MP4, WebM or MOV." }, { status: 415 });
  }

  const maxBytes = isVideo ? 80 * 1024 * 1024 : 15 * 1024 * 1024;
  if (file.size === 0) {
    return NextResponse.json({ ok: false, error: "The selected file is empty." }, { status: 400 });
  }
  if (file.size > maxBytes) {
    return NextResponse.json({ ok: false, error: `File is too large. Maximum size is ${isVideo ? "80 MB for videos" : "15 MB for images"}.` }, { status: 413 });
  }

  let header;
  try {
    header = Buffer.from(await file.slice(0, 128).arrayBuffer());
  } catch {
    return NextResponse.json({ ok: false, error: "Could not read the selected file. Please try again." }, { status: 400 });
  }
  if (!matchesDeclaredType(mime, detectFileKind(header))) {
    return NextResponse.json(
      { ok: false, error: "The file content does not match its image or video type. Choose a valid file and try again." },
      { status: 415 },
    );
  }

  const originalName = String(file.name || "upload").slice(0, 120);
  const safeName = originalName.replace(/[^a-zA-Z0-9._-]+/g, "_").replace(/^_+|_+$/g, "") || "upload";
  const fileName = `${Date.now()}-${safeName}`;

  try {
    const bytes = Buffer.from(await file.arrayBuffer());
    const client = new ImageKit({ privateKey: imagekit.privateKey });
    const uploaded = await client.files.upload({
      file: await toFile(bytes, fileName),
      fileName,
      folder: "/samraj-ac-service",
      useUniqueFileName: true,
    });

    if (!uploaded?.url) {
      return NextResponse.json({ ok: false, error: "Upload did not return a file URL." }, { status: 502 });
    }

    return NextResponse.json({
      ok: true,
      url: uploaded.url,
      fileId: uploaded.fileId || "",
      name: uploaded.name || fileName,
      thumbnailUrl: uploaded.thumbnailUrl || "",
      width: uploaded.width || null,
      height: uploaded.height || null,
      duration: uploaded.duration || null,
      fileType: uploaded.fileType || (isVideo ? "video" : "image"),
    });
  } catch (error) {
    const message = error?.message ? String(error.message).slice(0, 300) : "Upload failed.";
    return NextResponse.json({ ok: false, error: message }, { status: 502 });
  }
}
