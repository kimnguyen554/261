const API_URL = "https://6825bac40f0188d7e72e3427.mockapi.io/261";
let allProducts = [];

async function loadProducts() {
  try {
    const res = await fetch(API_URL);
    allProducts = await res.json();
    renderProducts(allProducts);
  } catch (error) {
    console.error("Lỗi khi tải sản phẩm:", error);
  }
}

function renderProducts(products) {
  const container = document.getElementById("product-list");
  container.innerHTML = products
    .map(
      (p) => `
    <div class="product-card">
      <img src="${p.img}" alt="${p.name}">
      <div class="product-info">
        <h3>${p.name}</h3>
        <p>Loại: ${p.type}</p>
        <span>${p.price}</span>
      </div>
    </div>
  `
    )
    .join("");
}

function filterProducts(type) {
  if (type === "all") renderProducts(allProducts);
  else renderProducts(allProducts.filter((p) => p.type === type));
}

function subscribeEmail(event) {
  event.preventDefault();
  const email = document.getElementById("emailInput").value.trim();
  const msg = document.getElementById("emailMessage");

  if (!email) {
    msg.textContent = "Vui lòng nhập email hợp lệ!";
    msg.style.color = "red";
    return;
  }

  msg.textContent = "🎉 Cảm ơn bạn đã đăng ký nhận tin!";
  msg.style.color = "green";
  document.getElementById("emailForm").reset();
}

loadProducts();
