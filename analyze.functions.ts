import { createServerFn } from "@tanstack/react-start";

import { analyzeInputSchema } from "./analyze";
import { analyzeNewsText } from "./analyze.server";

export const analyzeText = createServerFn({ method: "POST" })
  .inputValidator((data) => analyzeInputSchema.parse(data))
  .handler(async ({ data }) => analyzeNewsText(data.text));
