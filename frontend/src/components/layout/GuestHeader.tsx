import { Link } from "react-router-dom";
function GuestHeader() {
    return (
        <header className="guest-header">
            <div className="guest-header-container">
                <Link to="/courses" className="guest-brand">
                    <div className="guest-brand-icon">
                        <i className="bi bi-mortarboard-fill"></i>
                    </div>
                    <div className="guest-brand-text">
                        <span>English Learning</span>
                        <small>Learn. Practice. Grow.</small>
                    </div>
                </Link>
                <nav className="guest-nav">
                    <Link to="/courses" className="guest-nav-link">
                        <i className="bi bi-book me-1"></i>
                        Khóa học
                    </Link>
                </nav>
                <div className="guest-auth-actions">
                    <Link to="/login" className="guest-login-btn">
                        Đăng nhập
                    </Link>
                    <Link to="/register" className="guest-register-btn">
                        Đăng ký
                    </Link>
                </div>
            </div>
        </header>
    );
}
export default GuestHeader;