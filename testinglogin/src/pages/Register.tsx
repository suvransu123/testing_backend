import type React from "react";
import { useState } from "react";
import axios from "axios";
import "./Register.css";
import { useNavigate, Link } from "react-router-dom";

const Register: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"user" | "admin">("user");
  const [useremail, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [name, setName] = useState<string>("");
  const [errorMsg, setErrorMsg] = useState<string>("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:4000/api/v1/register", {
        email: useremail,
        password,
        name,
        role: activeTab, // "user" or "admin"
      });
      setErrorMsg("");
      navigate("/login");
    } catch (error: any) {
      setErrorMsg(error.response?.data?.message || "Something went wrong");
    }
  };

  const switchTab = (tab: "user" | "admin") => {
    setActiveTab(tab);
    setErrorMsg("");
    setEmail("");
    setPassword("");
    setName("");
  };

  return (
    <div className="container">
      <div className="form-box">

        {/* Tab Switcher */}
        <div className="tab-switcher">
          <div
            className="tab-slider"
            style={{ transform: activeTab === "admin" ? "translateX(100%)" : "translateX(0)" }}
          />
          <button type="button" className={`tab-btn ${activeTab === "user" ? "active" : ""}`} onClick={() => switchTab("user")}>
            User
          </button>
          <button type="button" className={`tab-btn ${activeTab === "admin" ? "active" : ""}`} onClick={() => switchTab("admin")}>
            Admin
          </button>
        </div>

        <span className="form-title">
          {activeTab === "admin" ? "👑 Admin Register" : "👤 User Register"}
        </span>

        <form onSubmit={handleSubmit}>
          <label>Name:</label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />

          <label>Email:</label>
          <input type="email" value={useremail} onChange={(e) => setEmail(e.target.value)} placeholder="Your email" />

          <label>Password:</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Your password" />

          {errorMsg && <p className="error-msg">{errorMsg}</p>}

          <button type="submit" className={`submit-btn ${activeTab === "admin" ? "admin-btn" : ""}`}>
            {activeTab === "admin" ? "Register as Admin" : "Register"}
          </button>
        </form>

        <p className="footer-text">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;