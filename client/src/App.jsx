import Navbar from "./Components/Navbar.jsx";
import {
  Routes,
  Route,
  useLocation
} from "react-router-dom";

import Login from "./Pages/Login.jsx";
import Register from "./Pages/Register.jsx";
import Home from "./Pages/Home.jsx";
import ProtectedRoute from "./Components/ProtectedRoute.jsx";
import Dashboard from "./Pages/Dashboard.jsx";
import AdminDashboard from "./Pages/adminDashboard.jsx";
import VerifyEmail from "./Pages/VerifyEmail.jsx";
import Footer from "./Components/Footer.jsx";

import EventDetail from "./Pages/EventsDetails.jsx";
import { useAuth } from "./Context/AuthContext.jsx";
import Events from "./Pages/Events.jsx";







const App = () => {
   const location = useLocation();
   const {loading} = useAuth() 


   const hideNavbar = location.pathname === '/login' || location.pathname === '/register' || location.pathname === '/verify';
   
   const hideFooter = location.pathname === '/login' || location.pathname === '/register' || location.pathname === '/verify' ; 
   


   if(loading){
    return <div className="text-center font-bold text-white"><h1>Loading....</h1> </div>
   }

  return (
    
      <div className="flex flex-col ">
           
           {!hideNavbar && <Navbar/>}
      

        <main className="flex w-full">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/events" element={<Events/>} />

            <Route path="/events/:id" element={<EventDetail />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
             <Route path='/verify' element={<VerifyEmail/>}/>     
                 {/*User Protected Route */}
                 <Route path="/dashboard" element={
                  <ProtectedRoute>
                    <Dashboard/>
                  </ProtectedRoute>
                 }/>

                 <Route path="/adminDash" element={
                  <ProtectedRoute>
                      <AdminDashboard/>
                  </ProtectedRoute>
                 }/>

               

             
                 


          </Routes>
        </main>

             {!hideFooter && <Footer/> }
      </div>
  
  );
};

export default App;