import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Header() {
    const navigate = useNavigate();

    const [user, setUser] = useState(
        JSON.parse(
            localStorage.getItem("user") || "{}"
        )
    );

    useEffect(() => {

        const handleUserUpdated = () => {
            const updatedUser = JSON.parse(
                localStorage.getItem("user") || "{}"
            );

            setUser(updatedUser);
        };

        window.addEventListener(
            "userUpdated",
            handleUserUpdated
        );

        return () => {
            window.removeEventListener(
                "userUpdated",
                handleUserUpdated
            );
        };

    }, []);


    const profilePath =
        user.role === "ADMIN"
            ? "/admin/profile"
            : user.role === "LECTURER"
                ? "/lecturer/profile"
                : "/student/profile";

    const avatarUrl = user.avatar?.fileUrl;

    const imageUrl =
        typeof avatarUrl === "string" && avatarUrl
            ? avatarUrl.startsWith("http")
                ? avatarUrl
                : `http://localhost:3000${avatarUrl}`
            : null;

    const handleGoToProfile = () => {
        navigate(profilePath);
    };

    const handleToggleSidebar = () => {
        const wrapper =
            document.getElementById("wrapper");

        wrapper?.classList.toggle("toggled");
    };

    const handleLogout = () => {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("user");

        navigate("/login");
    };

    return (
        <header className="admin-header">

            <div className="admin-header-left">

                <button
                    className="sidebar-toggle-btn"
                    onClick={handleToggleSidebar}
                >
                    <i className="bi bi-list"></i>
                </button>

                <div className="header-title">

                    <span className="header-system-name">
                        English Learning System
                    </span>

                    <span className="header-welcome">
                        Management Portal
                    </span>

                </div>

            </div>

            <div className="admin-header-right">

                <button
                    className="header-icon-btn"
                    type="button"
                >
                    <i className="bi bi-bell"></i>
                </button>

                <button
                    type="button"
                    className="header-user"
                    onClick={handleGoToProfile}
                >

                    <div className="header-user-avatar">

                        {imageUrl ? (
                            <img
                                src={imageUrl}
                                alt={user.fullName || "User"}
                            />
                        ) : (
                            user.fullName
                                ?.charAt(0)
                                .toUpperCase() || "U"
                        )}

                    </div>

                    <div className="header-user-info">

                        <div className="header-user-name">
                            {user.fullName || "User"}
                        </div>

                        <div className="header-user-role">
                            {user.role || "USER"}
                        </div>

                    </div>

                    <i className="bi bi-chevron-down header-profile-icon"></i>

                </button>

                <button
                    className="logout-btn"
                    onClick={handleLogout}
                >
                    <i className="bi bi-box-arrow-right"></i>

                    <span>
                        Logout
                    </span>
                </button>

            </div>

        </header>
    );
}

export default Header;