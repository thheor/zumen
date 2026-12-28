import { Elysia } from "elysia";
import { openapi, fromTypes } from "@elysia/openapi";
import { cors } from "@elysia/cors";
import { ApiError } from "./utils/apiError";
import { router } from "./routes";
import logixlysia from "logixlysia";
import { betterAuth, OpenAPI } from "./modules/auth";
import ENV from "./config/config";

const app = new Elysia()
  .use(
    cors({
      origin: ENV.CORS_ORIGIN,
      credentials: true,
    }),
  )
  .use(
    openapi({
      references: fromTypes(),
      documentation: {
        components: await OpenAPI.components,
        paths: await OpenAPI.getPaths(),
      },
    }),
  )
  .use(
    logixlysia({
      config: {
        customLogFormat:
          "{now} {level} {method} {pathname} {status} {duration} {ip}",
      },
    }),
  )
  .error({ ApiError })
  .onError(({ error, code }) => {
    if (error instanceof ApiError) {
      return new ApiError(error.status, error.code, error.message);
    }

    if (code === "VALIDATION") {
      return error.detail(error.message);
    }

    if (code === "NOT_FOUND") {
      return new ApiError(404, "NOT_FOUND", "Not found");
    }

    return new ApiError(500, "INTERNAL_ERROR", "Internal server error");
  })
  .use(betterAuth)
  .get("/user", ({ user, status }) => status(200, user), { auth: true })
  .get("/", ({ status }) => {
    return status(200, { message: "hello" });
  })
  .use(router)
  .listen(3000);
