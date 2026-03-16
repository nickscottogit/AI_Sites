import { z } from "zod";
import { insertRequestSchema, updateRequestSchema, insertServiceSchema, insertBusinessSubmissionSchema, updateBusinessSubmissionSchema } from "./schema";

export const errorSchemas = {
  validation: z.object({ message: z.string(), field: z.string().optional() }),
  notFound: z.object({ message: z.string() }),
  unauthorized: z.object({ message: z.string() }),
  internal: z.object({ message: z.string() }),
};

export const api = {
  requests: {
    list: {
      method: "GET" as const,
      path: "/api/requests" as const,
      responses: {
        200: z.array(z.any()),
        401: errorSchemas.unauthorized,
      },
    },
    get: {
      method: "GET" as const,
      path: "/api/requests/:id" as const,
      responses: {
        200: z.any(),
        401: errorSchemas.unauthorized,
        404: errorSchemas.notFound,
      },
    },
    create: {
      method: "POST" as const,
      path: "/api/requests" as const,
      input: insertRequestSchema,
      responses: {
        201: z.any(),
        400: errorSchemas.validation,
      },
    },
    update: {
      method: "PATCH" as const,
      path: "/api/requests/:id" as const,
      input: updateRequestSchema,
      responses: {
        200: z.any(),
        401: errorSchemas.unauthorized,
        404: errorSchemas.notFound,
      },
    },
    export: {
      method: "GET" as const,
      path: "/api/requests/export" as const,
      responses: {
        200: z.string(),
        401: errorSchemas.unauthorized,
      },
    },
  },
  services: {
    list: {
      method: "GET" as const,
      path: "/api/services" as const,
      responses: {
        200: z.array(z.any()),
      },
    },
    get: {
      method: "GET" as const,
      path: "/api/services/:id" as const,
      responses: {
        200: z.any(),
        404: errorSchemas.notFound,
      },
    },
  },
  businessSubmissions: {
    create: {
      method: "POST" as const,
      path: "/api/business-submissions" as const,
      input: insertBusinessSubmissionSchema,
      responses: {
        201: z.any(),
        400: errorSchemas.validation,
      },
    },
    list: {
      method: "GET" as const,
      path: "/api/business-submissions" as const,
      responses: {
        200: z.array(z.any()),
        401: errorSchemas.unauthorized,
      },
    },
    listApproved: {
      method: "GET" as const,
      path: "/api/business-submissions/approved" as const,
      responses: {
        200: z.array(z.any()),
      },
    },
    update: {
      method: "PATCH" as const,
      path: "/api/business-submissions/:id" as const,
      input: updateBusinessSubmissionSchema,
      responses: {
        200: z.any(),
        401: errorSchemas.unauthorized,
        404: errorSchemas.notFound,
      },
    },
  },
  admin: {
    login: {
      method: "POST" as const,
      path: "/api/admin/login" as const,
      input: z.object({ password: z.string() }),
      responses: {
        200: z.object({ success: z.boolean() }),
        401: errorSchemas.unauthorized,
      },
    },
    logout: {
      method: "POST" as const,
      path: "/api/admin/logout" as const,
      responses: {
        200: z.object({ success: z.boolean() }),
      },
    },
    me: {
      method: "GET" as const,
      path: "/api/admin/me" as const,
      responses: {
        200: z.object({ isAdmin: z.boolean() }),
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}

export type CreateRequestInput = z.infer<typeof insertRequestSchema>;
export type UpdateRequestInput = z.infer<typeof updateRequestSchema>;
export type CreateServiceInput = z.infer<typeof insertServiceSchema>;
export type AdminLoginInput = z.infer<typeof api.admin.login.input>;
export type CreateBusinessSubmissionInput = z.infer<typeof insertBusinessSubmissionSchema>;
export type UpdateBusinessSubmissionInput = z.infer<typeof updateBusinessSubmissionSchema>;
