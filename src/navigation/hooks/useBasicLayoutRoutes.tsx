import { Navigate, Route } from "react-router";
import { HomePage } from "../../pages/Home";

export const useBasicLayoutRoutes = () => {
  return (
    <>
      <Route index element={<Navigate to={'/auth/login'} />} />
    </>
  );
};
