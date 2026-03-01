import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";

import Landing from "./Landing/Landing";
import Login from "./Login/Login";
import Register from "./Register/Register";
import Navbar from "./Navbar/Navbar";
import Home from "./Home/Home";
import About from "./About/About";
import Contact from "./Contact/Contact";
import LinkPage from "./Link/Link";
import Offers from "./Offers/Offers";
import Userfeed from "./Userfeed/Userfeed";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route element={<Navbar />}>
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/links" element={<LinkPage />} />
          <Route path="/offers" element={<Offers/>}/>
          <Route path="/feedback" element={<Userfeed/>}/>

        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
