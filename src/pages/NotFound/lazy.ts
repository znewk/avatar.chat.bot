import { lazy } from "react";

export const NotFoundLazy = lazy(() =>
  import("./NotFound").then(({ NotFound }) => ({
    default: NotFound,
  })),
);
