import { Sprout } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="brand">
        <Sprout size={22} /> CultivAI
      </div>
      <p>Grow Smarter. Farm Better.</p>
      <small>© {new Date().getFullYear()} CultivAI. All rights reserved.</small>
    </footer>
  );
}