import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import "./main.css";

const Chitietsanpham = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://6825bac40f0188d7e72e3427.mockapi.io/261/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data))
      .catch((err) => console.error("Lỗi tải chi tiết:", err));
  }, [id]);

  if (!product) return <p>Đang tải...</p>;

  return (
    <div className="container">
      <h2>{product.name}</h2>
      <img src={product.img} alt={product.name} className="product-img" />
      <p>Loại: {product.type}</p>
      <p className="price">Giá: {product.price}</p>
      <Link to="/products" className="btn">
        Quay lại
      </Link>
    </div>
  );
};

export default Chitietsanpham;
