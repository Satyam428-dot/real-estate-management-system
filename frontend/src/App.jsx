import { Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

//Public Pages
import Home from "./pages/Home.jsx";
import LoginPage from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Agents from "./pages/Agents.jsx";
import Properties from "./pages/Properties.jsx";
import Blog from "./pages/Blog.jsx";
import BlogDetail from "./pages/BlogDetail.jsx"
import Contact from "./pages/Contact.jsx";
import About from "./pages/About.jsx";
import Career from "./pages/Career.jsx";

function App() {
    return (
        <>
            <ToastContainer 
                position="top-right"
                autoClose={3500}
                hideProgressBar={false}
                newestOnTop={true}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="colored"
            />

            <Routes>
                {/*Public Routes */}
                <Route path="/" element={<Home />} />
                <Route path="/Login" element={<LoginPage />} />
                <Route path="/Register" element={<Register />}/>
                <Route path="/Agents" element={<Agents />} />
                <Route path="/Properties" element={<Properties />} />
                <Route path="/Blog" element={<Blog />} />
                <Route path="/Blog/:id" element={<BlogDetail />} />
                <Route path="/Contact" element={<Contact />} />
                <Route path="/About" element={<About />} />
                <Route path="/Career" element={<Career />} />
            </Routes>
        </>
    );
}

export default App;
