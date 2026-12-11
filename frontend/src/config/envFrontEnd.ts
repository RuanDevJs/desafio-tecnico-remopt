"use client"

import { z } from "zod";

const envFrontEndSchema = z.object({
  NEXT_PUBLIC_API_URL: z.string(),
});

const envFrontEnd = envFrontEndSchema.parse(process.env);

export default envFrontEnd;