
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../services/api";
import Sidebar from "../components/Sidebar";

const History = () => {
    const navigate = useNavigate();

    const [analyses, setAnalyses] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const response = await api.get("/history");
                setAnalyses(response.data.analyses);
            } catch (error) {
                toast.error("Failed to load analysis history.");
            } finally {
                setLoading(false);
            }
        };

        fetchHistory();
    }, []);

    const openAnalysis = async (id) => {
        try {
            const response = await api.get(`/history/${id}`);

            navigate("/result", {
                state: {
                    analysis: {
                        ...response.data.analysis,
                        predictedGrade: response.data.analysis.predictedGrade,
                        nutrition: {
                            "energy-kcal_100g": response.data.analysis.nutrition.energy_kcal,
                            "fat_100g": response.data.analysis.nutrition.total_fat_g,
                            "saturated-fat_100g": response.data.analysis.nutrition.saturated_fat_g,
                            "sugars_100g": response.data.analysis.nutrition.total_sugars_g,
                            "fiber_100g": response.data.analysis.nutrition.dietary_fibre_g,
                            "proteins_100g": response.data.analysis.nutrition.protein_g,
                            "salt_100g": response.data.analysis.nutrition.salt_g
                        }
                    }
                }
            });

        } catch (error) {
            toast.error("Unable to open this analysis.");
        }
    };

    return (
        <div className="min-h-screen flex bg-[#f6f7f3] pt-16 md:pt-0">
            <Sidebar />

            <main className="min-w-0 flex-1 px-5 py-7 sm:px-7 md:px-10 md:py-9">
                <div className="mx-auto max-w-5xl">

                    <h1 className="text-2xl font-semibold text-[#24352C]">
                        Analysis History
                    </h1>

                    <p className="text-sm text-[#64736A] mt-2 mb-8">
                        View your previously analysed food labels.
                    </p>

                    <div className="surface overflow-hidden">

                        {loading ? (
                            <p className="p-6 text-sm text-[#64736A]">
                                Loading history...
                            </p>
                        ) : analyses.length === 0 ? (
                            <p className="p-6 text-sm text-[#64736A]">
                                No analysis records found.
                            </p>
                        ) : (
                            analyses.map((item) => (
                                <button
                                    key={item._id}
                                    onClick={() => openAnalysis(item._id)}
                                    className="w-full flex items-center justify-between gap-4 text-left p-5 border-b border-[#e2e7e1] last:border-0 transition-colors hover:bg-[#f6f7f3]"
                                >
                                    <div>
                                        <p className="text-sm font-medium">
                                            Food Label Analysis
                                        </p>
                                        <p className="text-xs text-[#64736A] mt-1">
                                            {new Date(item.createdAt).toLocaleString()}
                                        </p>
                                    </div>

                                    <span className="text-sm font-semibold text-[#244B3B]">
                                        Grade {item.predictedGrade}
                                    </span>
                                </button>
                            ))
                        )}

                    </div>
                </div>
            </main>
        </div>
    );
};

export default History;
