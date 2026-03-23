import { Link } from "react-router-dom";

import { useContext } from "react";
// import UserDashboard from "../../userDashboard/UserDashboard";
import { ContextProvider } from "../App";


const Navbar: React.FC = () => {
      const {isLogin}=useContext(ContextProvider)

  return (
    <>
      <nav
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          backgroundColor: "#0f172a",
          padding: "14px 32px",
          position: "sticky",
          top: 0,
          zIndex: 100,
          boxShadow: "0 2px 12px rgba(0,0,0,0.3)",
        }}
      >
        {/* Brand */}
        <div>
          <h1
            style={{
              color: "#00ff88",
              fontSize: "22px",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              margin: 0,
              fontFamily: "monospace",
            }}
          >
            testing
          </h1>
        </div>

        {/* Search */}
        <div>
          <input
            type="text"
            placeholder="Search..."
            style={{
              padding: "8px 16px",
              borderRadius: "8px",
              border: "1px solid #1e293b",
              backgroundColor: "#1e293b",
              color: "#e2e8f0",
              fontSize: "14px",
              outline: "none",
              width: "220px",
            }}
          />
        </div>

        {/* Links */}
        <div>
          <ul
            style={{
              display: "flex",
              gap: "8px",
              listStyle: "none",
              margin: 0,
              padding: 0,
            }}
          >
{isLogin ? (
  <Link to="/dashboard" style={{ textDecoration: "none" }}>
    <li
      style={{
        padding: "8px 18px",
        borderRadius: "8px",
        color: "#e2e8f0",
        fontSize: "14px",
        fontWeight: 600,
        cursor: "pointer",
        border: "1px solid #334155",
      }}
    >
      Dashboard
    </li>
  </Link>
) : (
  <Link to="/login" style={{ textDecoration: "none" }}>
    <li
      style={{
        padding: "8px 18px",
        borderRadius: "8px",
        color: "#e2e8f0",
        fontSize: "14px",
        fontWeight: 600,
        cursor: "pointer",
        border: "1px solid #334155",
      }}
    >
      Login
    </li>
  </Link>
)}
            <Link to="/register" style={{ textDecoration: "none" }}>
              <li
                style={{
                  padding: "8px 18px",
                  borderRadius: "8px",
                  backgroundColor: "#00ff88",
                  color: "#0f172a",
                  fontSize: "14px",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                Register
              </li>
            </Link>
          </ul>
        </div>
      </nav>
     
    </>
  );
};

export default Navbar;