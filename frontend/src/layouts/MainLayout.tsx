import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import "../styles/admin.css";
import "../styles/studentDashboard.css";
import "../styles/studentLearning.css";
import "../styles/studentXPHistory.css";
import "../styles/studentVocabulary.css";
import "../styles/studentGrammar.css";
import "../styles/studentQuiz.css";
import "../styles/profilePage.css";
import "../styles/changePasswordPage.css";
import "../styles/course.css";
import "../styles/guest.css";
import "../styles/studentCourses.css";


function MainLayout() {
    return (
        <div
            className="d-flex admin-layout"
            id="wrapper"
        >
            <Sidebar />
            <div
                className="admin-content-wrapper"
                id="page-content-wrapper"
            >
                <Header />
                <main className="admin-content">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}

export default MainLayout;