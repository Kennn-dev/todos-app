import type {
  RawReplyDefaultExpression,
  RawRequestDefaultExpression,
  RawServerDefault,
  RouteGenericInterface,
  RouteOptions,
} from "fastify";

export interface BaseController {
  readonly prefix: string;
  routes(): RouteOptions[];
}

export const defineRoute = <G extends RouteGenericInterface>(
  options: RouteOptions<
    RawServerDefault,
    RawRequestDefaultExpression,
    RawReplyDefaultExpression,
    G
  >,
): RouteOptions => options as unknown as RouteOptions;
