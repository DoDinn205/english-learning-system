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
        <nav className="navbar navbar-expand-lg navbar-light bg-light border-bottom">

            <div className="container-fluid">

                <button
                    className="btn btn-primary"
                    onClick={handleToggleSidebar}
                >
                    <i className="bi bi-list"></i>
                </button>

                <div className="ms-auto d-flex align-items-center">

                    <span className="me-3">

                        <i className="bi bi-person-circle me-2"></i>

                        {user.fullName}

                        {" "}

                        <span className="badge text-bg-secondary">

                            {user.role}

                        </span>

                    </span>

                    <button
                        className="btn btn-outline-danger btn-sm"
                        onClick={handleLogout}
                    >

                        <i className="bi bi-box-arrow-right me-1"></i>

                        Logout

                    </button>

                </div>

            </div>

        </nav>
    );
}

export default Header;