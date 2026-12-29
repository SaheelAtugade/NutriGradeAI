
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { toast } from "react-toastify";
import Navbar from "../components/Navbar";
import { ArrowRight, Leaf } from "lucide-react";

const Register = () => {
    const { register } = useAuth();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: ""
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            await register(
                formData.name,
                formData.email,
                formData.password
            );

            toast.success("Account created successfully!");
            navigate("/dashboard");
        } catch (error) {
            toast.error(
                error.response?.data?.message || "Registration failed."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="register-screen">
            <Navbar />

            <main className="register-main">
                <div className="register-wrapper">

                    <div className="register-heading">
                        <div className="register-icon">
                            <Leaf size={24} />
                        </div>

                        <h1>Create an account</h1>
                        <p>
                            Join NutriGrade to understand your food labels.
                        </p>
                    </div>

                    <div className="register-card">
                        <form
                            onSubmit={handleSubmit}
                            className="register-form"
                        >
                            <div className="register-field">
                                <label htmlFor="name">Full name</label>
                                <input
                                    id="name"
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Enter your name"
                                    autoComplete="name"
                                    required
                                />
                            </div>

                            <div className="register-field">
                                <label htmlFor="email">Email address</label>
                                <input
                                    id="email"
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="you@example.com"
                                    autoComplete="email"
                                    required
                                />
                            </div>

                            <div className="register-field">
                                <label htmlFor="password">Password</label>
                                <input
                                    id="password"
                                    type="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="Create a password"
                                    autoComplete="new-password"
                                    minLength={6}
                                    required
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="register-submit"
                            >
                                {loading ? "Creating account..." : "Create Account"}
                                {!loading && <ArrowRight size={17} />}
                            </button>
                        </form>

                        <div className="register-footer">
                            Already have an account?{" "}
                            <Link to="/login">Sign in</Link>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Register;
