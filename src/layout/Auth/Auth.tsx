import clsx from "clsx";
import { Outlet } from "react-router-dom";
import styles from "./Auth.module.css";

export const AuthLayout = () => {
  return (
    <div
      className={clsx(
        "flex flex-col min-h-screen md:grid md:grid-cols-2 md:grid-rows-1"
      )}
    >
      <div className={clsx("order-2 md:order-1 md:grid md:items-center")}>
        <Outlet />
      </div>
      <div className={clsx("order-1 md:order-2", styles.login_bg)}></div>
    </div>
  );
};
