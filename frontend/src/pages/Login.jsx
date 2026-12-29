
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/Authcontext";
import { toast } from "react-toastify";
import Navbar from "../components/Navbar";
import { ArrowRight, Leaf } from "lucide-react";

const Login = () => {
    const { login } = useAuth();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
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
            const user = await login(
                formData.email,
                formData.password
            );

            toast.success("Login successful!");
            navigate(user.role === "admin" ? "/admin" : "/dashboard");

        } catch (error) {
            toast.error(
                error.response?.data?.message || "Login failed."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#f6f7f3] flex flex-col">
            <Navbar />

            <main className="login-page">
                <div className="login-wrapper">

                    <div className="login-heading">
                        <div className="login-icon">
                            <Leaf size={25} />
                        </div>

                        <h1>Welcome back</h1>

                        <p>
                            Sign in to continue to your NutriGrade account.
                        </p>
                    </div>

                    <div className="login-card">
                        <form onSubmit={handleSubmit} className="login-form">

                            <div className="form-group">
                                <label className="form-label" htmlFor="email">
                                    Email address
                                </label>

                                <input
                                    id="email"
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="form-input"
                                    placeholder="you@example.com"
                                    autoComplete="email"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label" htmlFor="password">
                                    Password
                                </label>

                                <input
                                    id="password"
                                    type="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    className="form-input"
                                    placeholder="Enter your password"
                                    autoComplete="current-password"
                                    required
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="btn-primary login-submit"
                            >
                                {loading ? "Signing in..." : "Sign in"}
                                {!loading && <ArrowRight size={17} />}
                            </button>

                        </form>

                        <div className="login-register">
                            Don't have an account?{" "}
                            <Link to="/register">
                                Create an account
                            </Link>
                        </div>
                    </div>

                </div>
            </main>
        </div>
    );
};

export default Login;
