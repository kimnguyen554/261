export const API_URL = "https://6825bac40f0188d7e72e3427.mockapi.io/261";
import React from "react";
import Layout from "./Layout";
import Home from "./Home";
import ListProducts from "./ListProducts";
import Chitietsanpham from "./Chitietsanpham";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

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
