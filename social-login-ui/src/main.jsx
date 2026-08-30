import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import App from "./App.jsx";
import AdminLogin from "./AdminLogin.jsx";
import Admin from "./Admin.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>

        {/* Normal user page */}
        <Route
          path="/"
          element={<App />}
        />

        {/* Admin login */}
        <Route
          path="/admin"
          element={<AdminLogin />}
        />

        {/* Protected admin dashboard */}
        <Route
          path="/admin/dashboard"
          element={<Admin />}
        />

      </Routes>
    </BrowserRouter>
  </StrictMode>
);