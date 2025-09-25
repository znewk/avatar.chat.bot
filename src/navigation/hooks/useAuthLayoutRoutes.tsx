import { Route } from "react-router";
import { AppSuspense } from "../../components/AppSuspense";
import { LoginLazy } from "../../pages/Login/lazy";
import { RegisterLazy } from "../../pages/Register/lazy";
import { RegisterEcpLazy } from "../../pages/Register/ecp/lazy";
import { ConfirmMailLazy } from "../../pages/ConfirmMail/lazy";
import { ConfirmResetPasswordLazy } from "../../pages/ConfirmResetPassword/lazy";

export const useAuthLayoutRoutes = () => {
  return (
    <>
      <Route
        path="login"
        element={
          <AppSuspense>
            <LoginLazy />
          </AppSuspense>
        }
      />
      <Route
        path="register"
        element={
          <AppSuspense>
            <RegisterLazy />
          </AppSuspense>
        }
      />
    </>
  );
};
