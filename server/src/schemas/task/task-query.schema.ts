export const taskQuerySchema = {
  type: "object",
  properties: {
    keyword: { type: "string" },
    completed: { type: "boolean" },
    from: { type: "integer" },
    to: { type: "integer" },
  },
} as const;
