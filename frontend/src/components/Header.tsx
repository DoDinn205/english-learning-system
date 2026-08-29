import { useNavigate } from "react-router-dom";

function Header() {

    const navigate = useNavigate();

    const user = JSON.parse(
        localStorage.getItem("user") || "{}"
    );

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


                <div className="header-user">

                    <div className="header-user-avatar">

                        {user.fullName?.charAt(0) || "U"}

                    </div>

                    <div className="header-user-info">

                        <div className="header-user-name">

                            {user.fullName || "User"}

                        </div>

                        <div className="header-user-role">

                            {user.role || "USER"}

                        </div>

                    </div>

                </div>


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