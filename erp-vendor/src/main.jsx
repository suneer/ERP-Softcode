import React from "react";
import ReactDOM from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AuthProvider } from "./features/auth/authProvider";
import MainRoutes from "./mainRoutes";

const qc = new QueryClient();

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AuthProvider>
      <QueryClientProvider client={qc}>
        <MainRoutes />
      </QueryClientProvider>
    </AuthProvider>
  </React.StrictMode>
);
