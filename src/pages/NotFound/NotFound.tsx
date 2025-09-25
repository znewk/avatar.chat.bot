import clsx from "clsx";
import { useTranslation } from "react-i18next";

export const NotFound = () => {
  const { t } = useTranslation();

  return (
    <div className={clsx("flex min-h-screen flex-col items-center justify-center")}>
      Not Found
    </div>
  );
};
