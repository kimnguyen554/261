const API_URL = "https://6825bac40f0188d7e72e3427.mockapi.io/261";
const productsContainer = document.getElementById("products");
const filterButtons = document.querySelectorAll(".filter-btn");

async function fetchProducts() {
  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error("Lỗi tải dữ liệu!");
    const data = await res.json();
    displayProducts(data);
  } catch (err) {
    console.error(err);
    productsContainer.innerHTML = `<p style="color:white;">Không thể tải sản phẩm.</p>`;
  }
}

function displayProducts(products) {
  productsContainer.innerHTML = "";
  products.forEach((product) => {
    const div = document.createElement("div");
    div.className = "product-item";
    div.innerHTML = `
      <img src="${product.img}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p>${product.description || "Không có mô tả"}</p>
      <span>${product.price}</span>
    `;
    productsContainer.appendChild(div);
  });
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", async () => {
    const type = btn.dataset.type;
    const res = await fetch(API_URL);
    const data = await res.json();
    const filtered =
      type === "all" ? data : data.filter((p) => p.type === type);
    displayProducts(filtered);
  });
});

fetchProducts();
