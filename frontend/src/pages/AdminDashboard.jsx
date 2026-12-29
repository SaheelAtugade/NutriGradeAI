
import { useEffect, useState } from "react";
import { Users, FileSearch, LayoutDashboard } from "lucide-react";
import { toast } from "react-toastify";
import api from "../services/api";
import Sidebar from "../components/Sidebar";

const AdminDashboard = () => {
    const [stats, setStats] = useState({
        totalUsers: 0,
        totalAnalyses: 0
    });

    const [users, setUsers] = useState([]);
    const [analyses, setAnalyses] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAdminData = async () => {
            try {
                const [statsRes, usersRes, analysesRes] = await Promise.all([
                    api.get("/admin/stats"),
                    api.get("/admin/users"),
                    api.get("/admin/analyses")
                ]);

                setStats(statsRes.data.stats);
                setUsers(usersRes.data.users);
                setAnalyses(analysesRes.data.analyses);

            } catch (error) {
                toast.error(
                    error.response?.data?.message ||
                    "Failed to load admin dashboard."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchAdminData();
    }, []);

    return (
        <div className="min-h-screen flex bg-[#f6f7f3] pt-16 md:pt-0">
            <Sidebar />

            <main className="min-w-0 flex-1 px-5 py-7 sm:px-7 md:px-10 md:py-9">
                <div className="mx-auto max-w-7xl">

                    <div className="mb-8">
                        <h1 className="text-2xl font-semibold tracking-tight text-[#20332b]">
                            Admin Dashboard
                        </h1>
                        <p className="text-sm text-[#68756d] mt-2">
                            Monitor users and food label analyses.
                        </p>
                    </div>

                    {/* Statistics */}
                    <section className="grid sm:grid-cols-2 gap-5">

                        <div className="surface p-6">
                            <Users size={25} className="text-[#32674e]" />
                            <p className="text-sm text-[#68756d] mt-4">
                                Total Users
                            </p>
                            <p className="text-3xl font-semibold mt-1">
                                {loading ? "..." : stats.totalUsers}
                            </p>
                        </div>

                        <div className="surface p-6">
                            <FileSearch size={25} className="text-[#32674e]" />
                            <p className="text-sm text-[#68756d] mt-4">
                                Total Analyses
                            </p>
                            <p className="text-3xl font-semibold mt-1">
                                {loading ? "..." : stats.totalAnalyses}
                            </p>
                        </div>

                    </section>

                    {/* Users */}
                    <section className="mt-10">
                        <h2 className="text-lg font-semibold mb-4">
                            Registered Users
                        </h2>

                        <div className="surface overflow-x-auto">
                            <table className="w-full text-sm text-left">
                                <thead className="bg-[#f3f5f1] text-[#68756d]">
                                    <tr>
                                        <th className="p-4 font-medium">Name</th>
                                        <th className="p-4 font-medium">Email</th>
                                        <th className="p-4 font-medium">Role</th>
                                        <th className="p-4 font-medium">Joined</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {users.map((user) => (
                                        <tr
                                            key={user._id}
                                            className="border-t border-[#e2e7e1]"
                                        >
                                            <td className="p-4 font-medium">
                                                {user.name}
                                            </td>
                                            <td className="p-4 text-[#64736A]">
                                                {user.email}
                                            </td>
                                            <td className="p-4 capitalize">
                                                {user.role}
                                            </td>
                                            <td className="p-4 text-[#64736A]">
                                                {new Date(user.createdAt).toLocaleDateString()}
                                            </td>
                                        </tr>
                                    ))}

                                    {!loading && users.length === 0 && (
                                        <tr>
                                            <td colSpan="4" className="p-5 text-center text-[#64736A]">
                                                No users found.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </section>

                    {/* Analyses */}
                    <section className="mt-10">
                        <h2 className="text-lg font-semibold mb-4">
                            Food Analysis Records
                        </h2>

                        <div className="surface overflow-x-auto">
                            <table className="w-full text-sm text-left">
                                <thead className="bg-[#f3f5f1] text-[#68756d]">
                                    <tr>
                                        <th className="p-4 font-medium">User</th>
                                        <th className="p-4 font-medium">Email</th>
                                        <th className="p-4 font-medium">Grade</th>
                                        <th className="p-4 font-medium">Date</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {analyses.map((item) => (
                                        <tr
                                            key={item._id}
                                            className="border-t border-[#e2e7e1]"
                                        >
                                            <td className="p-4 font-medium">
                                                {item.userId?.name || "Unknown"}
                                            </td>
                                            <td className="p-4 text-[#64736A]">
                                                {item.userId?.email || "Unknown"}
                                            </td>
                                            <td className="p-4 font-semibold text-[#244B3B]">
                                                {item.predictedGrade}
                                            </td>
                                            <td className="p-4 text-[#64736A]">
                                                {new Date(item.createdAt).toLocaleDateString()}
                                            </td>
                                        </tr>
                                    ))}

                                    {!loading && analyses.length === 0 && (
                                        <tr>
                                            <td colSpan="4" className="p-5 text-center text-[#64736A]">
                                                No analysis records found.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </section>

                </div>
            </main>
        </div>
    );
};

export default AdminDashboard;
