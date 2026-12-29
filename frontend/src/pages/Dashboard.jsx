
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ScanLine, History, ArrowRight } from "lucide-react";
import { useAuth } from "../context/Authcontext";
import api from "../services/api";
import Sidebar from "../components/Sidebar";

const Dashboard = () => {
    const { user } = useAuth();
    const [analyses, setAnalyses] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const response = await api.get("/history");
                setAnalyses(response.data.analyses);
            } catch (error) {
                console.error("Failed to load dashboard:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchHistory();
    }, []);

    return (
        <div className="min-h-screen flex bg-[#f6f7f3] pt-16 md:pt-0">
            <Sidebar />

            <main className="min-w-0 flex-1 px-5 py-7 sm:px-7 md:px-10 md:py-9">
                <div className="mx-auto max-w-6xl">

                    <h1 className="text-2xl font-semibold tracking-tight text-[#20332b]">
                        Welcome, {user?.name}
                    </h1>

                    <p className="text-[#68756d] mt-2">
                        Here's an overview of your food label analyses.
                    </p>

                    <div className="grid sm:grid-cols-2 gap-5 mt-8">

                        <div className="surface p-6">
                            <History className="text-[#32674e]" size={24} />
                            <p className="text-sm text-[#68756d] mt-4">
                                Total Analyses
                            </p>
                            <p className="text-3xl font-semibold mt-1">
                                {loading ? "..." : analyses.length}
                            </p>
                        </div>

                        <div className="surface p-6 flex flex-col justify-between">
                            <div>
                                <ScanLine className="text-[#32674e]" size={24} />
                                <p className="font-medium mt-4">
                                    Analyse a Food Label
                                </p>
                                <p className="text-sm text-[#68756d] mt-1">
                                    Upload a nutrition facts label to get started.
                                </p>
                            </div>

                            <Link
                                to="/analyze"
                                className="btn-primary mt-5 w-fit"
                            >
                                Start Analysis <ArrowRight size={17} />
                            </Link>
                        </div>

                    </div>

                    <section className="mt-10">
                        <div className="flex justify-between items-center mb-5">
                            <h2 className="text-lg font-semibold">
                                Recent Analyses
                            </h2>

                            <Link
                                to="/history"
                                className="text-sm text-[#244B3B] font-medium"
                            >
                                View all
                            </Link>
                        </div>

                        <div className="surface overflow-hidden">
                            {loading ? (
                                <p className="p-6 text-sm text-[#64736A]">
                                    Loading analyses...
                                </p>
                            ) : analyses.length === 0 ? (
                                <p className="p-6 text-sm text-[#64736A]">
                                    No analyses yet. Upload your first food label.
                                </p>
                            ) : (
                                analyses.slice(0, 5).map((item) => (
                                    <div
                                        key={item._id}
                                        className="flex items-center justify-between p-5 border-b border-[#E3E8E3] last:border-0"
                                    >
                                        <div>
                                            <p className="font-medium text-sm">
                                                Food Label Analysis
                                            </p>
                                            <p className="text-xs text-[#64736A] mt-1">
                                                {new Date(item.createdAt).toLocaleDateString()}
                                            </p>
                                        </div>

                                        <span className="font-semibold text-[#244B3B]">
                                            Grade {item.predictedGrade}
                                        </span>
                                    </div>
                                ))
                            )}
                        </div>
                    </section>

                </div>
            </main>
        </div>
    );
};

export default Dashboard;
