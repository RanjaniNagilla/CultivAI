import { Link } from "react-router-dom";
import {
  Sprout, ScanSearch, FlaskConical, CloudSun,
  Droplets, MessageCircle, ArrowRight, Leaf
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import FeatureCard from "../components/FeatureCard";

const features = [
  {
    icon: Sprout,
    title: "AI Crop Recommendation",
    description: "Explore suitable crops based on soil nutrients and environmental conditions.",
    link: "/crop-recommendation"
  },
  {
    icon: ScanSearch,
    title: "Plant Disease Detection",
    description: "Upload plant images for AI-assisted disease identification.",
    link: "/disease-detection"
  },
  {
    icon: FlaskConical,
    title: "Soil Health Analysis",
    description: "Understand soil pH, nitrogen, phosphorus and potassium levels.",
    link: "/soil-analysis"
  },
  {
    icon: Leaf,
    title: "Fertilizer Advisory",
    description: "Explore nutrient management recommendations based on soil information.",
    link: "/fertilizer-advice"
  },
  {
    icon: Droplets,
    title: "Smart Irrigation",
    description: "Get irrigation guidance based on crop and environmental information.",
    link: "/irrigation-advice"
  },
  {
    icon: MessageCircle,
    title: "AI Farming Assistant",
    description: "Ask agricultural questions and explore farming guidance.",
    link: "/chatbot"
  }
];

export default function Home() {
  return (
    <>
      <Navbar />

      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">✦ INTELLIGENCE FOR MODERN FARMING</span>
          <h1>Grow Smarter.<br /><span>Farm Better.</span></h1>
          <p>
            Empowering farmers with intelligent agricultural insights,
            smarter crop decisions and technology-driven farming support.
          </p>

          <div className="hero-actions">
            <Link to="/register" className="primary-button">
              Get Started <ArrowRight size={18} />
            </Link>
            <a href="#features" className="secondary-button">Explore Features</a>
          </div>

          <div className="hero-trust">
            <span><Leaf size={17} /> Smart agriculture</span>
            <span><Sprout size={17} /> Better decisions</span>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200"
            alt="Green agricultural farmland"
          />
          <div className="image-caption">
            <Sprout size={25} />
            <div>
              <strong>The future of farming</strong>
              <small>Powered by intelligent technology</small>
            </div>
          </div>
        </div>
      </section>

      <section className="section features-section" id="features">
        <div className="section-heading">
          <span className="eyebrow">WHAT WE OFFER</span>
          <h2>Everything your farm needs, <span>in one place.</span></h2>
          <p>Explore technology-powered tools designed to support better farming decisions.</p>
        </div>

        <div className="features-grid">
          {features.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </section>

      <section className="about-section" id="about">
        <div>
          <span className="eyebrow">ABOUT CULTIVAI</span>
          <h2>Technology meets <span>agriculture.</span></h2>
          <p>
            CultivAI brings agricultural information and intelligent
            decision-support tools together to help farmers make
            informed choices throughout the growing season.
          </p>
          <Link to="/register" className="primary-button">
            Start Exploring <ArrowRight size={18} />
          </Link>
        </div>
        <div className="about-visual">
          <Sprout size={110} strokeWidth={1} />
          <h3>Grow with knowledge.</h3>
          <p>Make every farming decision count.</p>
        </div>
      </section>

      <Footer />
    </>
  );
}