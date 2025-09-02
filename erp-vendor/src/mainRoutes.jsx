import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./features/auth/Login";
import ContactPersons from "./features/contacts/ContactPersons";
import ProtectedRoute from "./components/ProtectedRoute";

export default function MainRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/contacts"
          element={
            <ProtectedRoute>
              <ContactPersons />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
