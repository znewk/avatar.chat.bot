import { Route, Routes } from "react-router-dom";
import { AppSuspense } from "../components/AppSuspense";
import { CabinetLayout } from "../layout/Cabinet/CabinetLayout";
import { NotFoundLazy } from "../pages/NotFound/lazy";
import { useCabinetLayoutRoutes } from "./hooks/useCabinetLayoutRoutes";

export const AppRouter = () => {
  const cabinetLayoutRoutes = useCabinetLayoutRoutes();

  return (
    <Routes>
      <Route path="/chat" element={<CabinetLayout />}>{cabinetLayoutRoutes}</Route>
      <Route
        path="*"
        element={
          <AppSuspense>
            <NotFoundLazy />
          </AppSuspense>
        }
      />
    </Routes>
  );
};
