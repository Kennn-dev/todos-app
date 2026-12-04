export interface BaseController {
  readonly key: string;
  getRoutes(): void;
}
