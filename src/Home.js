import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="container home">
      <h1>Cà phê 261</h1>
      <p>Đậm đà hương vị Việt – Thức tỉnh cảm hứng mỗi ngày.</p>
      <Link to="/products" className="btn">
        Xem sản phẩm
      </Link>
    </div>
  );
};

export default Home;
