import React from "react";
import { Link } from "react-router-dom";

const Layout = ({ children }) => {
  return (
    <>
      <header
        style={{ background: "#3b1e1e", padding: "15px", textAlign: "center" }}
      >
        <Link
          to="/"
          style={{ color: "#fff", fontSize: "22px", textDecoration: "none" }}
        >
          ☕ Cà phê 261
        </Link>
      </header>
      <main>{children}</main>
      <footer
        style={{
          background: "#3b1e1e",
          color: "#f5e6d3",
          padding: "10px",
          textAlign: "center",
        }}
      >
        © 2025 Cà phê 261 — Đậm đà hương vị Việt
      </footer>
    </>
  );
};

export default Layout;
