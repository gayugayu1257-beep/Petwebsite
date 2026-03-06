import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Footer from "./components/Footer";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";
import ConsultPage from "./pages/Consults";
import ConsultNow from "./pages/ConsultNow";
import Dog from "./pages/Dog";
import Cat from "./pages/Cat";
import Pethelp from "./pages/Pethelp";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/Order-success" element={<OrderSuccess />} />
        <Route path="/consult" element={<ConsultPage />} />
        <Route path="/consultnow" element={<ConsultNow />} />
        <Route path="/dog" element={<Dog />} />
        <Route path="/cat" element={<Cat />} />
        <Route path="/pethelp" element={<Pethelp />} />
      
      </Routes>
      <Footer />
    </>
  );
}

export default App;   