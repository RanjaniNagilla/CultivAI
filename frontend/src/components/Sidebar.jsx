import { NavLink } from "react-router-dom";
import {
  LayoutDashboard, Sprout, ScanSearch, FlaskConical,
  Leaf, Droplets, CloudSun, MessageCircle, User
} from "lucide-react";

const links = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/crop-recommendation", label: "Crop Recommendation", icon: Sprout },
  { to: "/disease-detection", label: "Disease Detection", icon: ScanSearch },
  { to: "/soil-analysis", label: "Soil Analysis", icon: FlaskConical },
  { to: "/fertilizer-advice", label: "Fertilizer Advice", icon: Leaf },
  { to: "/irrigation-advice", label: "Irrigation", icon: Droplets },
  { to: "/weather", label: "Weather", icon: CloudSun },
  { to: "/chatbot", label: "AI Assistant", icon: MessageCircle },
  { to: "/profile", label: "My Profile", icon: User }
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">🌱 CultivAI</div>
      <p className="sidebar-label">WORKSPACE</p>

      {links.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          end={to === "/dashboard"}
          className={({ isActive }) => isActive ? "side-link active" : "side-link"}
        >
          <Icon size={19} />
          {label}
        </NavLink>
      ))}
    </aside>
  );
}