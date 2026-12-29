
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Upload, Image as ImageIcon } from "lucide-react";
import { toast } from "react-toastify";
import api from "../services/api";
import Sidebar from "../components/Sidebar";

const Analyze = () => {
    const navigate = useNavigate();

    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState("");
    const [loading, setLoading] = useState(false);

    const handleImageChange = (e) => {
        const file = e.target.files[0];

        if (!file) return;

        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp"
        ];

        if (!allowedTypes.includes(file.type)) {
            toast.error("Please select a JPG, PNG or WEBP image.");
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            toast.error("Image size must be below 5 MB.");
            return;
        }

        setImage(file);
        setPreview(URL.createObjectURL(file));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!image) {
            toast.error("Please select a nutrition label image.");
            return;
        }

        const formData = new FormData();
        formData.append("image", image);

        setLoading(true);

        try {
            const response = await api.post(
                "/analysis/analyze",
                formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data"
                    }
                }
            );

            toast.success("Analysis completed!");

            navigate("/result", {
                state: {
                    analysis: response.data
                }
            });

        } catch (error) {
            toast.error(
                error.response?.data?.message || "Analysis failed."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex bg-[#f6f7f3] pt-16 md:pt-0">
            <Sidebar />

            <main className="min-w-0 flex-1 px-5 py-7 sm:px-7 md:px-10 md:py-9">
                <div className="mx-auto max-w-3xl">

                    <h1 className="text-2xl font-semibold text-[#24352C]">
                        Analyse Food Label
                    </h1>

                    <p className="text-sm text-[#64736A] mt-2">
                        Upload a clear image of the nutrition facts table.
                    </p>

                    <form onSubmit={handleSubmit} className="mt-8">

                        <div className="surface p-6 md:p-10">

                            <label
                                htmlFor="food-image"
                                className="min-h-64 border-2 border-dashed border-[#c9d5cc] rounded-xl flex flex-col items-center justify-center cursor-pointer p-6 text-center transition-colors hover:bg-[#f6f7f3]"
                            >
                                {preview ? (
                                    <img
                                        src={preview}
                                        alt="Nutrition label preview"
                                        className="max-h-64 max-w-full object-contain rounded"
                                    />
                                ) : (
                                    <>
                                        <Upload size={32} className="text-[#244B3B]" />

                                        <p className="font-medium mt-4">
                                            Choose a nutrition label image
                                        </p>

                                        <p className="text-sm text-[#64736A] mt-2">
                                            JPG, PNG or WEBP · Maximum 5 MB
                                        </p>
                                    </>
                                )}

                                <input
                                    id="food-image"
                                    type="file"
                                    accept="image/jpeg,image/png,image/webp"
                                    onChange={handleImageChange}
                                    className="hidden"
                                />
                            </label>

                            {image && (
                                <div className="flex items-center gap-2 mt-4 text-sm text-[#64736A]">
                                    <ImageIcon size={17} />
                                    {image.name}
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={loading || !image}
                                className="btn-primary w-full mt-6 disabled:opacity-50"
                            >
                                {loading ? "Analysing label..." : "Analyse Food Label"}
                            </button>

                            <p className="text-xs text-center text-[#64736A] mt-4">
                                Please ensure the nutrition values are clearly visible.
                            </p>

                        </div>

                    </form>
                </div>
            </main>
        </div>
    );
};

export default Analyze;
