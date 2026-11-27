import { createBrowserRouter } from "react-router";
import { Login } from "./pages/Login";
import { MotherLogin } from "./pages/MotherLogin";
import { AshaWorkerLogin } from "./pages/AshaWorkerLogin";
import { GovernmentLogin } from "./pages/GovernmentLogin";
import { MotherDashboard } from "./pages/MotherDashboard";
import { AshaWorkerDashboard } from "./pages/AshaWorkerDashboard";
import { GovernmentDashboard } from "./pages/GovernmentDashboard";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Login,
  },
  {
    path: "/mother-login",
    Component: MotherLogin,
  },
  {
    path: "/asha-login",
    Component: AshaWorkerLogin,
  },
  {
    path: "/government-login",
    Component: GovernmentLogin,
  },
  {
    path: "/mother",
    Component: MotherDashboard,
  },
  {
    path: "/asha-worker",
    Component: AshaWorkerDashboard,
  },
  {
    path: "/government",
    Component: GovernmentDashboard,
  },
]);