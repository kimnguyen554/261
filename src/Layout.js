// src/Layout.js
import React from "react";
import "./assets/css/main.css";

const Layout = ({ children }) => {
  return (
    <>
      <header className="header">
        <div className="inner">
          <div className="logo">☕ Cà phê 261</div>
          <nav>
            <ul className="nav-links">
              <li><a href="/">Trang chủ</a></li>
              <li><a href="/products">Sản phẩm</a></li>
              <li><a href="/trang1">Giới thiệu</a></li>
            </ul>
          </nav>
        </div>
        <div className="hero">
          <h1>Đậm đà hương vị Việt</h1>
          <p>Hạt chọn – Rang thủ công – Tách thưởng thức</p>
        </div>
      </header>

      <main>{children}</main>

      <footer className="footer">
        © 2025 Cà phê 261 — Đậm đà hương vị Việt
      </footer>
    </>
  );
};

export default Layout;
