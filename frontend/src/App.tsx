import { BrowserRouter, Routes, Route } from "react-router-dom";

import LoginPage from "./pages/auth/LoginPage";
import RegisterPage from "./pages/auth/RegisterPage";
import ProtectedRoute from "./components/ProtectedRoute";
import MainLayout from "./layouts/MainLayout";
import UsersPage from "./pages/admin/UsersPage";
import RolesPage from "./pages/admin/RolesPage";
import RanksPage from "./pages/admin/RanksPage";
import CEFRLevelsPage from "./pages/admin/CEFRLevelsPage";
import CoursesPage from "./pages/admin/CoursesPage";
import ModulesPage from "./pages/admin/ModulesPage";
import LessonsPage from "./pages/admin/LessonsPage";
import GrammarPage from "./pages/admin/GrammarPage";
import VocabulariesPage from "./pages/admin/VocabulariesPage";
import QuizzesPage from "./pages/admin/QuizzesPage";
import QuestionsPage from "./pages/admin/QuestionsPage";
import AnswersPage from "./pages/admin/AnswersPage";
import MediaPage from "./pages/admin/MediaPage";
import EnrollmentPage from "./pages/admin/EnrollmentsPage";
import UserLessonProgressPage from "./pages/admin/UserLessonProgressPage";
import UserVocabularyPage from "./pages/admin/UserVocabularyPage";
import QuizAttemptPage from "./pages/admin/QuizAttemptPage";
import XPHistoryPage from "./pages/admin/XPHistoryPage";
import DashboardPage from "./pages/admin/DashboardPage";
import StudentDashboardPage from "./pages/student/StudentDashboardPage";
import StudentCoursesPage from "./pages/student/StudentCoursePage";
import StudentLearningLayout from "./components/layout/StudentLearningLayout";
import StudentLearningWelcomePage from "./pages/student/StudentLearningWelcomePage";
import LessonLearningPage from "./pages/student/LessonLearningPage";
import QuizLearningPage from "./pages/student/QuizLearningPage";
import StudentXPHistoryPage from "./pages/student/StudentXPHistoryPage";
import StudentVocabularyPage from "./pages/student/StudentVocabulariesPage";
import GrammarLearningPage from "./pages/student/StudentGrammarLearningPage";
import ProfilePage from "./pages/account/ProfilePage";
import ChangePasswordPage from "./pages/account/ChangePasswordPage";
import ForgotPasswordPage from "./pages/auth/ForgotPasswordPage";
import VerifyOtpPage from "./pages/auth/VerifyOtpPage";
import ResetPasswordPage from "./pages/auth/ResetPasswordPage";
import CourseListPage from "./pages/guest/CourseListPage";
import CourseDetailPage from "./pages/guest/CourseDetailPage";
import StudentBrowseCoursesPage from "./pages/student/StudentBrowseCoursesPage";
import LecturerPage from "./pages/lecturer/LecturerPage";
import LecturerModulePage from "./pages/lecturer/LecturerModulePage";
import LecturerLessonPage from "./pages/lecturer/LecturerLessonPage";
import LecturerVocabularyPage from "./pages/lecturer/LecturerVocabularyPage";
import LecturerGrammarPage from "./pages/lecturer/LecturerGrammarPage";
import LecturerQuizPage from "./pages/lecturer/LecturerQuizPage";
import LecturerQuestionPage from "./pages/lecturer/LecturerQuestionPage";
import LecturerAnswerPage from "./pages/lecturer/LecturerAnswerPage";



function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<CourseListPage />}
        />
        <Route
          path="/register"
          element={<RegisterPage />}
        />
        <Route
          path="/login"
          element={<LoginPage />}
        />
        <Route
          path="/forgot-password"
          element={<ForgotPasswordPage />}
        />
        <Route
          path="/verify-otp"
          element={<VerifyOtpPage />}
        />
        <Route
          path="/reset-password"
          element={<ResetPasswordPage />}
        />

        <Route
          element={
            <ProtectedRoute
              allowedRoles={["ADMIN"]}
            >
              <MainLayout />
            </ProtectedRoute>
          }
        >
          <Route
            path="/admin"
            element={<DashboardPage />}
          />
          <Route
            path="/admin/profile"
            element={<ProfilePage />}
          />
          <Route
            path="/admin/change-password"
            element={<ChangePasswordPage />}
          />
          <Route
            path="/admin/users"
            element={<UsersPage />}
          />
          <Route
            path="/admin/enrollments"
            element={<EnrollmentPage />}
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
            path="/admin/user-lesson-progress"
            element={<UserLessonProgressPage />}
          />
          <Route
            path="/admin/user-vocabularies"
            element={<UserVocabularyPage />}
          />
          <Route
            path="/admin/quiz-attempts"
            element={<QuizAttemptPage />}
          />
          <Route
            path="/admin/xp-histories"
            element={<XPHistoryPage />}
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
            path="/admin/lessons"
            element={<LessonsPage />}
          />
          <Route
            path="/admin/grammars"
            element={<GrammarPage />}
          />
          <Route
            path="/admin/vocabularies"
            element={<VocabulariesPage />}
          />
          <Route
            path="/admin/quizzes"
            element={<QuizzesPage />}
          />
          <Route
            path="/admin/questions"
            element={<QuestionsPage />}
          />
          <Route
            path="/admin/answers"
            element={<AnswersPage />}
          />
          <Route
            path="/admin/media"
            element={<MediaPage />}
          />
        </Route>

        <Route
          element={
            <ProtectedRoute
              allowedRoles={["LECTURER"]}
            >
              <MainLayout />
            </ProtectedRoute>
          }
        >
          <Route
            path="/lecturer"
            element={<LecturerPage />}
          />
          <Route
            path="/lecturer/profile"
            element={<ProfilePage />}
          />
          <Route
            path="/lecturer/change-password"
            element={<ChangePasswordPage />}
          />
          <Route
            path="/lecturer/modules"
            element={<LecturerModulePage />}
          />
          <Route path="/lecturer/grammars"
            element={<LecturerGrammarPage />}
          />
          <Route
            path="/lecturer/lessons"
            element={<LecturerLessonPage />}
          />
          <Route
            path="/lecturer/quizzes"
            element={<LecturerQuizPage />}
          />
          <Route
            path="/lecturer/vocabularies"
            element={<LecturerVocabularyPage />}
          />
          <Route
            path="/lecturer/questions"
            element={<LecturerQuestionPage />}
          />
          <Route
            path="/lecturer/answers"
            element={<LecturerAnswerPage />}
          />
        </Route>

        <Route
          element={
            <ProtectedRoute
              allowedRoles={["STUDENT"]}
            >
              <MainLayout />
            </ProtectedRoute>
          }
        >
          <Route
            path="/student"
            element={<StudentDashboardPage />}
          />
          <Route
            path="/student/profile"
            element={<ProfilePage />}
          />
          <Route
            path="/student/change-password"
            element={<ChangePasswordPage />}
          />
          <Route
            path="/student/courses"
            element={<StudentCoursesPage />}
          />
          <Route
            path="/student/courses/browse"
            element={<StudentBrowseCoursesPage />}
          />
          <Route
            path="/student/courses/:courseId/learn"
            element={<StudentLearningLayout />}
          >
            <Route
              index
              element={<StudentLearningWelcomePage />}
            />
            <Route
              path="lesson/:lessonId"
              element={<LessonLearningPage />}
            />
            <Route
              path="lesson/:lessonId/vocabulary"
              element={<StudentVocabularyPage />}
            />
            <Route
              path="lesson/:lessonId/grammar"
              element={<GrammarLearningPage />}
            />
            <Route
              path="quiz/:quizId"
              element={<QuizLearningPage />}
            />
          </Route>
          <Route
            path="/student/xp-histories"
            element={<StudentXPHistoryPage />}
          />
        </Route>
        <Route path="/courses"
          element={<CourseListPage />}
        />
        <Route
          path="/courses/:id"
          element={<CourseDetailPage />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;