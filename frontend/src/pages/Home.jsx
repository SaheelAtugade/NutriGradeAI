
import { Link } from "react-router-dom";
import {
    ArrowRight,
    ScanLine,
    ChartNoAxesCombined,
    ShieldCheck
} from "lucide-react";
import { useAuth } from "../context/Authcontext";
import Navbar from "../components/Navbar";

const Home = () => {
    const { user } = useAuth();

    const dashboardPath = user?.role === "admin"
        ? "/admin"
        : "/dashboard";

    const features = [
        {
            icon: ScanLine,
            title: "Simple Label Upload",
            description:
                "Upload a packaged food nutrition label for automated nutritional data extraction."
        },
        {
            icon: ChartNoAxesCombined,
            title: "Nutritional Analysis",
            description:
                "Understand key nutritional values and the predicted Nutri-Score grade."
        },
        {
            icon: ShieldCheck,
            title: "Informed Decisions",
            description:
                "Get clear explanations to understand nutritional composition."
        }
    ];

    return (
        <div className="home-page">
            <Navbar />

            <main className="home-main">

                <section className="home-hero">
                    <p className="home-eyebrow">
                        FOOD LABEL ANALYSIS & NUTRITIONAL TRANSPARENCY
                    </p>

                    <h1>
                        Understand what's inside
                        <span> your food.</span>
                    </h1>

                    <p className="home-description">
                        Make informed food choices with clear nutritional
                        insights. Upload a food label and understand its
                        nutritional composition with NutriGrade.
                    </p>

                    <div className="home-actions">
                        <Link
                            to={user ? dashboardPath : "/register"}
                            className="btn-primary"
                        >
                            Analyse a Food Label
                            <ArrowRight size={18} />
                        </Link>

                        {!user && (
                            <Link to="/login" className="btn-secondary">
                                Login
                            </Link>
                        )}
                    </div>
                </section>

                <section className="home-features">
                    {features.map((feature) => {
                        const Icon = feature.icon;

                        return (
                            <article
                                className="home-feature"
                                key={feature.title}
                            >
                                <Icon
                                    size={25}
                                    strokeWidth={1.8}
                                    className="home-feature-icon"
                                />

                                <h3>{feature.title}</h3>
                                <p>{feature.description}</p>
                            </article>
                        );
                    })}
                </section>

            </main>

            <footer className="home-footer">
                © {new Date().getFullYear()} NutriGrade. All rights reserved.
            </footer>
        </div>
    );
};

export default Home;

