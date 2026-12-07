const nullableEpoch = { type: ["integer", "null"] } as const;

export const taskBodySchema = {
  type: "object",
  required: ["title"],
  additionalProperties: false,
  properties: {
    title: { type: "string", minLength: 1 },
    content: { type: ["string", "null"] },
    tags: {
      type: "array",
      items: {
        type: "object",
        required: ["name"],
        properties: { id: { type: "string" }, name: { type: "string" } },
      },
    },
    createdDate: nullableEpoch,
    endDate: nullableEpoch,
  },
} as const;
