import clsx from "clsx";
import { PropsWithChildren, Suspense } from "react";
import { useTranslation } from "react-i18next";

export const Fallback = () => {
  const { t } = useTranslation();

  return (
    <div
      className={clsx(
        "grid h-[100dvh] place-items-center overflow-hidden bg-white text-primary"
      )}
    >
      <h1 className={clsx("text-2xl font-semibold")}>
        {t("app.loadingPage")}
      </h1>
    </div>
  );
};

export const AppSuspense = ({ children }: PropsWithChildren) => {
  return <Suspense fallback={<Fallback />}>{children}</Suspense>;
};
