import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./Layout";
import Home from "./Home";
import ListProducts from "./ListProducts";
import Chitietsanpham from "./Chitietsanpham";

const App = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<ListProducts />} />
          <Route path="/product/:id" element={<Chitietsanpham />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
