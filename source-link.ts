import { z } from "zod";

/** User-supplied reference only; never fetched or treated as verification. */
export const sourceLinkSchema = z.string().trim().max(2048, "Keep the source link under 2,048 characters.").refine((value) => {
  if (!value) return true;
  try {
    const url = new URL(value);
    return ["https:", "http:"].includes(url.protocol) && !url.username && !url.password;
  } catch {
    return false;
  }
}, "Enter a complete http:// or https:// link without login details, or leave it blank.");