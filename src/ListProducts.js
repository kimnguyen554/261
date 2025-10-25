import React, { useEffect, useState } from "react";
import "../assets/css/main.css"; // hoặc đường dẫn tới main.css
import "../style.css"; // file style bạn vừa thêm

const ListProducts = () => {
  const [products, setProducts] = useState([]);
  const [filter, setFilter] = useState("all");

  // Gọi API từ MockAPI
  useEffect(() => {
    fetch("https://6825bac40f0188d7e72e3427.mockapi.io/261")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((error) => console.error("❌ Lỗi tải sản phẩm:", error));
  }, []);

  // Lọc theo loại cà phê
  const filteredProducts =
    filter === "all"
      ? products
      : products.filter((item) => item.type.toLowerCase() === filter);

  return (
    <div className="container">
      <h2>Sản phẩm nổi bật</h2>

      {/* Bộ lọc */}
      <div className="filter-buttons">
        <button
          className={`filter-btn ${filter === "all" ? "active" : ""}`}
          onClick={() => setFilter("all")}
        >
          Tất cả
        </button>
        <button
          className={`filter-btn ${filter === "arabica" ? "active" : ""}`}
          onClick={() => setFilter("arabica")}
        >
          Arabica
        </button>
        <button
          className={`filter-btn ${filter === "robusta" ? "active" : ""}`}
          onClick={() => setFilter("robusta")}
        >
          Robusta
        </button>
        <button
          className={`filter-btn ${filter === "blend" ? "active" : ""}`}
          onClick={() => setFilter("blend")}
        >
          Blend
        </button>
      </div>

      {/* Lưới sản phẩm */}
      <div className="products-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((p) => (
            <div key={p.id} className="product-item">
              <img src={p.img} alt={p.name} />
              <h3>{p.name}</h3>
              <p>Loại: {p.type}</p>
              <span>{p.price}</span>
            </div>
          ))
        ) : (
          <p>Đang tải sản phẩm...</p>
        )}
      </div>
    </div>
  );
};

export default ListProducts;
