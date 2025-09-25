import { lazy } from "react";

export const ChatLazy = lazy(() =>
  import("./Chat").then(({ Chat }) => ({
    default: Chat,
  })),
);
