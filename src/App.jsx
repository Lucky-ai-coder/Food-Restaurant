import { Routes, Route } from "react-router-dom";
import Create from "./pages/Create.jsx";
import Login from "./pages/login.jsx";
import Home from "./pages/Home.jsx";
import User from "./pages/User.jsx";


function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/create" element={<Create />} />
      <Route path="/login" element={<Login />} />
      <Route path="/user" element={<User/>} />
    </Routes>
  );
}

export default App;
