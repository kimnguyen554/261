import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const ListProducts = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://6825bac40f0188d7e72e3427.mockapi.io/261")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="container">
      <h2>Danh sách sản phẩm</h2>
      <div className="product-grid">
        {products.map((p) => (
          <div key={p.id} className="product-card">
            <img src={p.img} alt={p.name} />
            <div className="product-info">
              <h3>{p.name}</h3>
              <p>{p.type}</p>
              <p className="price">{p.price}</p>
              <Link to={`/product/${p.id}`} className="btn">
                Xem chi tiết
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ListProducts;
