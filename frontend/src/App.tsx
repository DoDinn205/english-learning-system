import { BrowserRouter, Routes, Route } from "react-router-dom";

import LoginPage from "./pages/auth/LoginPage";
import MainLayout from "./layouts/MainLayout";
import UsersPage from "./pages/admin/UsersPage";
import RolesPage from "./pages/admin/RolesPage";

function AdminPage() {
  return <h1>ADMIN PAGE</h1>;
}
function LecturerPage() {
  return <h1>LECTURER PAGE</h1>;
}
function StudentPage() {
  return <h1>STUDENT PAGE</h1>;
}
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<LoginPage />}
        />
        <Route
          path="/login"
          element={<LoginPage />}
        />
        <Route
          element={<MainLayout />}
        >

          <Route
            path="/admin"
            element={<AdminPage />}
          />
          <Route
            path="/admin/users"
            element={<UsersPage />}
          />
          <Route
            path="/admin/roles"
            element={<RolesPage />}
          />

          <Route
            path="/lecturer"
            element={<LecturerPage />}
          />

          <Route
            path="/student"
            element={<StudentPage />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;