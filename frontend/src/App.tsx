import { BrowserRouter, Routes, Route } from "react-router-dom";

import LoginPage from "./pages/auth/LoginPage";
import MainLayout from "./layouts/MainLayout";
import UsersPage from "./pages/admin/UsersPage";
import RolesPage from "./pages/admin/RolesPage";
import RanksPage from "./pages/admin/RanksPage";
import CEFRLevelsPage from "./pages/admin/CEFRLevelsPage";
import CoursesPage from "./pages/admin/CoursesPage";
import ModulesPage from "./pages/admin/ModulesPage";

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
            path="/admin/ranks"
            element={<RanksPage />}
          />
          <Route
            path="/admin/cefr-levels"
            element={<CEFRLevelsPage />}
          />
          <Route
            path="/admin/courses"
            element={<CoursesPage />}
          />
          <Route
            path="/admin/modules"
            element={<ModulesPage />}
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