import React, { useEffect, useState } from "react";

const Home = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://6825bac40f0188d7e72e3427.mockapi.io/261")
      .then(res => res.json())
      .then(data => setProducts(data.slice(0, 4)))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="home">
      <section className="hero">
        <h2>Đậm đà hương vị Việt</h2>
        <p>Cà phê 261 – nơi khởi đầu cho những buổi sáng tràn đầy năng lượng ☕</p>
      </section>

      <h3>Sản phẩm nổi bật</h3>
      <div className="product-grid">
        {products.map(p => (
          <div key={p.id} className="product-card">
            <img src={p.img} alt={p.name} />
            <div className="product-info">
              <h4>{p.name}</h4>
              <p>{p.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
