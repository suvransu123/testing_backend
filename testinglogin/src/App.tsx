
import { Routes , Route } from "react-router-dom"
import Login from "./pages/login.tsx"
import Register from "./pages/Register.tsx"
import UserDashboard from "../userDashboard/UserDashboard.tsx"
import axios from "axios";
import { useEffect, useState } from "react";
import { createContext } from "react";


 export const ContextProvider=createContext<any>(null)
import Home from "./pages/home"
import AdminDashboard from "./pages/admindashboard/AdminDashboard.tsx";

function App() {
  const [isLogin,setIsLogin] = useState(false);
    useEffect(()=>{
    async function CheckDashboard(){
     try{
       await axios('http://localhost:4000/api/v1/me',{withCredentials:true})
       setIsLogin(true)
     }
     catch(error){
         setIsLogin(false)
     }
  }
    CheckDashboard();
  },[])

  return (
    <>       
      <ContextProvider.Provider value={{isLogin,setIsLogin}} >
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<UserDashboard />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
      </ContextProvider.Provider>
    </>
  )
}

export default App;
