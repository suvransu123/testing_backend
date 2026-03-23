
import { useState , useEffect} from "react"
import axios from "axios"
//  import { Link } from "react-router-dom"
  import { useNavigate } from "react-router-dom"
import { ContextProvider } from "../src/App"

import { useContext } from "react"
 const UserDashboard: React.FC=()=>{
  const { setIsLogin}=useContext(ContextProvider)
  const navigate=useNavigate()
    const [userdata,setUserdata]= useState<any>(null)
     async function getDataUser (){
      try{
        const res = await axios.get("http://localhost:4000/api/v1/dashboard",{
          withCredentials:true
      })
      setUserdata(res.data);
    }
    catch(error){
        console.log(error)
    }
      }
    useEffect(()=>{
        getDataUser()
    },[])
     function handleLogout(){
        localStorage.removeItem("token")
        // window.location.href="/login"
        setIsLogin(false)
        navigate("/login");
     }
   
           return (
  <div
    style={{
      minHeight: "100vh",
      backgroundColor: "#2f2d50",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    }}
  >
    <div
      style={{
        backgroundColor: "#166686",
        padding: "30px",
        borderRadius: "10px",
        width: "350px",
        textAlign: "center",
        color: "white",
      }}
    >
      <h2>Dashboard</h2>

      <div style={{ marginTop: "10px" }}>
        Name: <span style={{ color: "yellow" }}>{userdata?.user?.name}</span>
      </div>

      <div style={{ marginTop: "10px" }}>
        Email: <span style={{ color: "yellow" }}>{userdata?.user?.email}</span>
      </div>

      <button
        style={{
          marginTop: "20px",
          padding: "13px",
          backgroundColor: "#26266d",
          border: "none",
          color:  "red",
          cursor: "pointer",
          borderRadius: "5px"
        
       }}
         onClick={handleLogout}
      >
         {/* <Link to="/login" style={{ textDecoration: "none", color: "yellow" }}>
  Logout
</Link> */} Logout
        
      </button>
    </div>
  </div>
);
        
    
 }
 export default UserDashboard;