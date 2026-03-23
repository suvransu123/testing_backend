// import React, { useState } from "react";
// import axios from "axios";
// import "./Login.css";
// import { useNavigate, Link } from "react-router-dom";
// import { useContext } from "react";
// import { ContextProvider } from "../App";
// type LoginResponse = {
//   token: string;
//   user: { id: string; email: string; password: string };
// };

// const Login: React.FC = () => {

//   const { setIsLogin } = useContext(ContextProvider);
//   const navigate = useNavigate();
//   const [loginerr, setLoginErr] = useState<string>("");
//   const [useremail, setEmail] = useState<string>("");
//   const [password, setPassword] = useState<string>("");

//   const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();
//     try {
//       const response = await axios.post<LoginResponse>(
//         "http://localhost:4000/api/v1/login",
//         { email: useremail, password },
//         { withCredentials: true }
//       );
//       console.log(response.data);
//       // localStorage.setItem("token", response.data.token);
//       setIsLogin(true);
//       navigate("/dashboard");
//     } catch (error: any) {
//       setLoginErr(error.response?.data?.message || "Something went wrong");
//     }
//   };

//   return (
//     <div className="login-container">
//       <form onSubmit={handleSubmit} className="login-form">
//         <h2 className="login-title">Login</h2>

//         <input
//           type="email"
//           placeholder="Email"
//           value={useremail}
//           onChange={(e) => setEmail(e.target.value)}
//           className="login-input"
//         />
//         <input
//           type="password"
//           placeholder="Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           className="login-input"
//         />

//         {loginerr && <p className="login-error">{loginerr}</p>}

//         <button type="submit" className="login-btn">Login</button>

//         <p className="login-footer">
//           Don't have an account? <Link to="/register">Register</Link>
//         </p>
//       </form>
//     </div>
//   );
// };

// export default Login;
import React, { useState, useContext } from "react";
import axios from "axios";
import "./Login.css";
import { useNavigate, Link } from "react-router-dom";
import { ContextProvider } from "../App";

type LoginResponse = {
  token: string;
  user: { id: string; email: string; role: string };
};

const Login: React.FC = () => {
  const { setIsLogin } = useContext(ContextProvider);
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<"user" | "admin">("user");
  const [loginerr, setLoginErr] = useState<string>("");
  const [useremail, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoginErr("");
    try {
      const response = await axios.post<LoginResponse>(
        "http://localhost:4000/api/v1/login",
        { email: useremail, password },
        { withCredentials: true }
      );
      const role = response.data.user.role;
     setIsLogin(true);

setTimeout(() => {
  if (role === "admin") navigate("/admin");
  else navigate("/dashboard");
}, 100);
    } catch (error: any) {
      setLoginErr(error.response?.data?.message || "Something went wrong");
    }
  };

  const switchTab = (tab: "user" | "admin") => {
    setActiveTab(tab);
    setLoginErr("");
    setEmail("");
    setPassword("");
  };

  return (
    <div className="login-container">
      <div className="login-form">

        {/* Sliding Tab */}
        <div className="tab-switcher">
          <div
            className="tab-slider"
            style={{ transform: activeTab === "admin" ? "translateX(100%)" : "translateX(0)" }}
          />
          <button
            type="button"
            className={`tab-btn ${activeTab === "user" ? "active" : ""}`}
            onClick={() => switchTab("user")}
          >
            User Login
          </button>
          <button
            type="button"
            className={`tab-btn ${activeTab === "admin" ? "active" : ""}`}
            onClick={() => switchTab("admin")}
          >
            Admin Login
          </button>
        </div>

        <h2 className="login-title">
          {activeTab === "admin" ? "👑 Admin Login" : "👤 User Login"}
        </h2>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            value={useremail}
            onChange={(e) => setEmail(e.target.value)}
            className="login-input"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="login-input"
          />

          {loginerr && <p className="login-error">{loginerr}</p>}

          <button
            type="submit"
            className={`login-btn ${activeTab === "admin" ? "admin-btn" : ""}`}
          >
            {activeTab === "admin" ? "Login as Admin" : "Login"}
          </button>
        </form>

        <p className="login-footer">
          Don't have an account? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;