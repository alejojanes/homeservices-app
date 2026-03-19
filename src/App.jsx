import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Layout from "./components/Layout";
import Workers from "./pages/Workers";
import Services from "./pages/Services";
import PrivateRoute from "./components/PrivateRoute";
import User from "./pages/User";
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

const Categories = () => <h2>Categories</h2>;
const Jobs = () => <h2>Trabajos</h2>;
const Profile = () => <h2>Perfil</h2>;

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* 🔓 Públicas */}
        <Route path="/" element={<Login />} />
        <Route path="/user" element={<User />} />

        {/* 🔐 Privadas */}
        <Route
          element={
            <PrivateRoute>
              <Layout />
            </PrivateRoute>
          }
        >
          <Route path="/workers" element={<Workers />} />
          <Route path="/services" element={<Services />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/profile" element={<Profile />} />
        </Route>

      </Routes>
      <ToastContainer 
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
      />
    </BrowserRouter>
    
  );
}