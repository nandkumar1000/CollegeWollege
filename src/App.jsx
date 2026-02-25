import { Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";
import Layout from "./app/layout";
import Home from "./app/page";
import About from "./app/about/page";
import Contact from "./app/contact/page";
import Login from "./app/login/page";
import NotFound from "./app/not-found";
import Cart from "./app/cart/page";
import Preloader from "./components/Preloader";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Preloader />;

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  );
}

export default App;