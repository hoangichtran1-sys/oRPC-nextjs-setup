import { z } from "zod";
import { baseProcedure, requireAuth } from "../init";
import { ORPCError } from "@orpc/client";

export const userRouter = baseProcedure.router({
  getUser: baseProcedure.use(requireAuth).handler(async ({ context }) => {
    return {
      user: context.user,
    };
  }),
});

export const helloRouter = baseProcedure.router({
  test: baseProcedure
    .input(
      z.object({
        name: z.string(),
      }),
    )
    .handler(async ({ input }) => {
      return `Hello ORPC with ${input.name}`;
    }),
  action: baseProcedure
    .input(
      z.object({
        name: z.string(),
      }),
    )
    .handler(async ({ input }) => {
      throw new ORPCError("BAD_REQUEST", { message: "Something went wrong" })
      return `$Test mutation with ${input.name}`;
    }),
});
