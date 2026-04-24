import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="home">
      <h1>🌍 Global Pricing Dashboard</h1>
      <p>
        Explore countries and see our selling price in each market.
      </p>

      <Link to="/map" className="btn-primary">
        Open World Map
      </Link>
    </div>
  );
}
