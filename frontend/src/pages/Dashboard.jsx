import { Link } from "react-router-dom";
import {
  Sprout, ScanSearch, FlaskConical, Droplets,
  CloudSun, MessageCircle, ArrowUpRight
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

const tools = [
  { title: "Crop Recommendation", description: "Discover suitable crops for your soil.", icon: Sprout, path: "/crop-recommendation" },
  { title: "Disease Detection", description: "Upload a plant image for analysis.", icon: ScanSearch, path: "/disease-detection" },
  { title: "Soil Health", description: "Explore your soil nutrient information.", icon: FlaskConical, path: "/soil-analysis" },
  { title: "Irrigation Advice", description: "Explore irrigation guidance.", icon: Droplets, path: "/irrigation-advice" },
  { title: "Weather", description: "Check weather information for your location.", icon: CloudSun, path: "/weather" },
  { title: "AI Assistant", description: "Ask questions about farming.", icon: MessageCircle, path: "/chatbot" }
];

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="page-container">
      <div className="dashboard-welcome">
        <div>
          <span className="eyebrow">YOUR FARMING WORKSPACE</span>
          <h1>Welcome, {user?.name || "Farmer"}! 👋</h1>
          <p>What would you like to explore today?</p>
        </div>
        <div className="date-pill">{new Date().toLocaleDateString()}</div>
      </div>

      <div className="dashboard-banner">
        <div>
          <span>SMART FARMING STARTS HERE</span>
          <h2>Make informed decisions for a better harvest.</h2>
          <p>Explore CultivAI's agricultural decision-support tools.</p>
          <Link to="/crop-recommendation">Explore crop advisor →</Link>
        </div>
        <Sprout size={100} strokeWidth={1} />
      </div>

      <div className="section-heading dashboard-heading">
        <h2>Your farming tools</h2>
        <p>Choose a service to get started.</p>
      </div>

      <div className="dashboard-grid">
        {tools.map(({ title, description, icon: Icon, path }) => (
          <Link to={path} className="dashboard-card" key={title}>
            <div className="feature-icon"><Icon size={24} /></div>
            <h3>{title}</h3>
            <p>{description}</p>
            <span className="card-arrow"><ArrowUpRight size={19} /></span>
          </Link>
        ))}
      </div>

      <div className="notice">
        <strong>Note:</strong> Advisory results depend on the availability and
        validation of the connected agricultural services. Always verify
        important farming decisions with local agricultural experts.
      </div>
    </div>
  );
}