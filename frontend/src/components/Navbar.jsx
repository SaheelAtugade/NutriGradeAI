
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { LogOut, LayoutDashboard } from "lucide-react";

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const dashboardPath = user?.role === "admin"
        ? "/admin"
        : "/dashboard";

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <header className="sticky top-0 z-40 h-[68px] w-full shrink-0 border-b border-[#e2e7e1] bg-white/95 backdrop-blur-sm">
            <nav className="mx-auto flex h-full w-full max-w-7xl items-center justify-between px-5 sm:px-8">
                <Link to="/" className="text-[21px] font-bold tracking-[-0.04em] text-[#245340]">
                    NutriGrade
                </Link>

                <div className="flex items-center gap-4 sm:gap-6">
                    {user ? (
                        <>
                            <Link
                                to={dashboardPath}
                                className="flex items-center gap-2 text-sm font-medium text-[#52665b] transition-colors hover:text-[#18382c]"
                            >
                                <LayoutDashboard size={18} />
                                Dashboard
                            </Link>

                            <button
                                onClick={handleLogout}
                                className="flex items-center gap-2 border-0 bg-transparent text-sm font-medium text-[#68756d] transition-colors hover:text-[#a33c35]"
                            >
                                <LogOut size={18} />
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link
                                to="/login"
                                className="text-sm font-medium text-[#52665b] transition-colors hover:text-[#18382c]"
                            >
                                Login
                            </Link>

                            <Link
                                to="/register"
                                className="inline-flex min-h-10 items-center justify-center whitespace-nowrap rounded-lg bg-[#245340] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#18382c]"
                            >
                                Get Started
                            </Link>
                        </>
                    )}
                </div>
            </nav>
        </header>
    );
};

export default Navbar;
