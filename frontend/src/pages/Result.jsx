
import { useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Sidebar from "../components/Sidebar";

const gradeColors = {
    A: "#26734D",
    B: "#78A85B",
    C: "#D6B94D",
    D: "#E69A4D",
    E: "#C65B50"
};

const nutrientLabels = [
    { key: "energy-kcal_100g", label: "Energy", unit: "kcal" },
    { key: "fat_100g", label: "Total Fat", unit: "g" },
    { key: "saturated-fat_100g", label: "Saturated Fat", unit: "g" },
    { key: "sugars_100g", label: "Total Sugars", unit: "g" },
    { key: "fiber_100g", label: "Dietary Fibre", unit: "g" },
    { key: "proteins_100g", label: "Protein", unit: "g" },
    { key: "salt_100g", label: "Salt", unit: "g" }
];

const Result = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const analysis = location.state?.analysis;

    if (!analysis) {
        return (
            <div className="min-h-screen flex items-center justify-center pt-16 md:pt-0">
                <div className="text-center">
                    <p className="text-[#64736A]">
                        No analysis result available.
                    </p>
                    <button
                        onClick={() => navigate("/analyze")}
                        className="btn-primary mt-4"
                    >
                        Analyse a Food Label
                    </button>
                </div>
            </div>
        );
    }

    const grade = analysis.predictedGrade;
    const nutrition = analysis.nutrition || {};

    return (
        <div className="min-h-screen flex bg-[#f6f7f3] pt-16 md:pt-0">
            <Sidebar />

            <main className="min-w-0 flex-1 px-5 py-7 sm:px-7 md:px-10 md:py-9">
                <div className="mx-auto max-w-4xl">

                    <button
                        onClick={() => navigate("/dashboard")}
                        className="flex items-center gap-2 text-sm text-[#64736A] mb-7"
                    >
                        <ArrowLeft size={17} />
                        Back to Dashboard
                    </button>

                    <h1 className="text-2xl font-semibold text-[#24352C]">
                        Food Analysis Result
                    </h1>

                    <p className="text-sm text-[#64736A] mt-2">
                        Nutritional information standardized per 100g.
                    </p>

                    <section className="surface p-8 mt-7">
                        <p className="text-sm text-[#64736A]">
                            Predicted Nutri-Score
                        </p>

                        <div className="flex items-center gap-5 mt-5">
                            <div
                                className="w-20 h-20 rounded-lg flex items-center justify-center text-4xl font-bold text-white"
                                style={{ backgroundColor: gradeColors[grade] || "#64736A" }}
                            >
                                {grade}
                            </div>

                            <div>
                                <h2 className="text-xl font-semibold">
                                    Grade {grade}
                                </h2>
                                <p className="text-sm text-[#64736A] mt-1">
                                    Predicted by the machine learning model.
                                </p>
                            </div>
                        </div>

                        <div className="grid grid-cols-5 gap-2 mt-7">
                            {["A", "B", "C", "D", "E"].map((item) => (
                                <div
                                    key={item}
                                    className="rounded-md py-2 text-center text-white font-semibold"
                                    style={{
                                        backgroundColor: gradeColors[item],
                                        opacity: item === grade ? 1 : 0.35
                                    }}
                                >
                                    {item}
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="mt-8">
                        <h2 className="text-lg font-semibold mb-4">
                            Nutritional Breakdown
                        </h2>

                        <div className="surface overflow-hidden">
                            {nutrientLabels.map((item) => {
                                const value = nutrition[item.key];

                                return (
                                    <div
                                        key={item.key}
                                        className="flex items-center justify-between px-5 py-4 border-b border-[#E3E8E3] last:border-0"
                                    >
                                        <span className="text-sm text-[#64736A]">
                                            {item.label}
                                        </span>

                                        <span className="text-sm font-medium">
                                            {value === null || value === undefined
                                                ? "Unavailable"
                                                : `${Number(value).toFixed(2)} ${item.unit}`}
                                        </span>
                                    </div>
                                );
                            })}
                        </div>
                    </section>

                    <p className="text-xs text-[#64736A] mt-5">
                        The grade is a model prediction based on extracted
                        nutritional values. It is not an official certification.
                    </p>

                </div>
            </main>
        </div>
    );
};

export default Result;
