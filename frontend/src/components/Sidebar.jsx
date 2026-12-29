
import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
    LayoutDashboard,
    ScanLine,
    History,
    User,
    LogOut,
    Menu,
    X
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

const Sidebar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [mobileOpen, setMobileOpen] = useState(false);

    const isAdmin = user?.role === "admin";

    const links = isAdmin
        ? [
            { name: "Dashboard", path: "/admin", icon: LayoutDashboard }
        ]
        : [
            { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
            { name: "Analyse Food", path: "/analyze", icon: ScanLine },
            { name: "History", path: "/history", icon: History },
            { name: "Profile", path: "/profile", icon: User }
        ];

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    const closeMenu = () => setMobileOpen(false);

    return (
        <>
            {/* Mobile top bar */}
            <div className="fixed inset-x-0 top-0 z-40 flex h-16 items-center justify-between border-b border-[#e2e7e1] bg-white px-5 md:hidden">
                <span className="text-xl font-bold tracking-[-0.04em] text-[#245340]">
                    NutriGrade
                </span>

                <button
                    onClick={() => setMobileOpen(!mobileOpen)}
                    className="rounded-lg p-2 text-[#245340] hover:bg-[#f3f5f1]"
                    aria-label="Toggle navigation"
                >
                    {mobileOpen ? <X size={23} /> : <Menu size={23} />}
                </button>
            </div>

            {/* Mobile backdrop */}
            {mobileOpen && (
                <button
                    aria-label="Close navigation"
                    onClick={closeMenu}
                    className="fixed inset-0 z-40 bg-[#13251d]/35 md:hidden"
                />
            )}

            {/* Sidebar */}
            <aside
                className={`
                    fixed md:sticky top-0 left-0 z-50
                    w-[250px] min-w-[250px] h-screen
                    bg-white border-r border-[#e2e7e1]
                    flex flex-col
                    transition-transform duration-200
                    ${mobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
                `}
            >
                {/* Logo */}
                <div className="hidden md:flex h-[68px] px-6 items-center border-b border-[#e2e7e1]">
                    <span className="text-xl font-bold tracking-[-0.04em] text-[#245340]">
                        NutriGrade
                    </span>
                </div>

                {/* Navigation links */}
                <div className="flex-1 px-4 py-7 overflow-y-auto">

                    <p className="px-3 mb-3 text-[10px] font-bold uppercase tracking-[0.14em] text-[#8a958d]">
                        Main Menu
                    </p>

                    <nav className="space-y-1">
                        {links.map((link) => {
                            const Icon = link.icon;

                            return (
                                <NavLink
                                    key={link.path}
                                    to={link.path}
                                    end
                                    onClick={closeMenu}
                                    className={({ isActive }) => `
                                        flex items-center gap-3
                                        px-3 py-2.5 rounded-lg
                                        text-sm font-medium
                                        transition-colors
                                        ${isActive
                                            ? "bg-[#e8f0e9] text-[#245340]"
                                            : "text-[#68756d] hover:bg-[#f3f5f1] hover:text-[#245340]"
                                        }
                                    `}
                                >
                                    <Icon size={19} strokeWidth={1.8} />
                                    {link.name}
                                </NavLink>
                            );
                        })}
                    </nav>
                </div>

                {/* Account section */}
                <div className="border-t border-[#e2e7e1] p-4">

                    <div className="mb-4 px-2">
                        <p className="text-sm font-semibold text-[#20332b] truncate">
                            {user?.name}
                        </p>

                        <p className="text-xs text-[#8a958d] mt-1 truncate">
                            {user?.email}
                        </p>

                        <span className="inline-block mt-2 text-[10px] font-semibold uppercase tracking-wide text-[#245340] bg-[#e8f0e9] px-2 py-1 rounded-md">
                            {user?.role}
                        </span>
                    </div>

                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-[#68756d] hover:bg-red-50 hover:text-red-700 transition-colors"
                    >
                        <LogOut size={18} />
                        Logout
                    </button>

                </div>
            </aside>
        </>
    );
};

export default Sidebar;
