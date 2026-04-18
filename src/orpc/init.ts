import { auth } from "@/lib/auth";
import { ORPCError, os } from "@orpc/server";

type Session = typeof auth.$Infer.Session;

export type Context = {
  session: Session | null;
};

export const baseProcedure = os.$context<Context>();

export const requireAuth = baseProcedure.middleware(
  async ({ next, context }) => {
    if (!context.session || !context.session.user) {
      throw new ORPCError("UNAUTHORIZED", { message: "Unauthorized" });
    }

    return next({
      context: {
        user: context.session.user,
      },
    });
  },
);
