import { InferRouterInputs, InferRouterOutputs } from "@orpc/server";
import { baseProcedure } from "../init";
import { helloRouter, userRouter } from "./user";

export const router = baseProcedure.router({
  user: userRouter,
  hello: helloRouter
});

export type Router = typeof router;

export type Inputs = InferRouterInputs<Router>;
export type Outputs = InferRouterOutputs<Router>;
