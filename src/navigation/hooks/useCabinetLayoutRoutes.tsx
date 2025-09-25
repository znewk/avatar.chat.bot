import { Route } from "react-router-dom";
import { Chat } from "../../pages/Chat";

export const useCabinetLayoutRoutes = () => (
  <>
    <Route
      path="main"
      element={
        <>
          <Chat />
        </>
      }
    />
  </>
);
