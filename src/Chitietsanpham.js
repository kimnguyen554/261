import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const Chitietsanpham = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://6825bac40f0188d7e72e3427.mockapi.io/261/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data))
      .catch((err) => console.error(err));
  }, [id]);

  if (!product) return <p>Đang tải...</p>;

  return (
    <div className="product-detail">
      <img src={product.img} alt={product.name} />
      <div className="detail-info">
        <h2>{product.name}</h2>
        <p>Loại: {product.type}</p>
        <p className="price">{product.price}</p>
      </div>
    </div>
  );
};

export default Chitietsanpham;
