import "./index.css";
import "./styles/theme.css";
import "react-toastify/dist/ReactToastify.min.css";
import { ToastContainer } from "react-toastify";
import useScrollToTop from "./hooks/useScrollToTop";
import { AppRouter } from "./navigation";

export default function App() {
  useScrollToTop();
  return (
    <div id="app-container">
      <div id="app-wrapper">
        <ToastContainer position="top-right" hideProgressBar />
        <AppRouter />
      </div>
    </div>
  );
}
