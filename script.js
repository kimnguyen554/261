// Sản phẩm
const products = [
  {
    id: 1,
    name: "Cà phê Arabica rang mộc",
    price: "89.000đ",
    type: "arabica",
    img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=1000&q=80&auto=format=fit-crop",
  },
  {
    id: 2,
    name: "Cà phê Robusta phin giấy",
    price: "55.000đ",
    type: "robusta",
    img: "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=1000&q=80&auto=format=fit-crop",
  },
  {
    id: 3,
    name: "Cold Brew Cam Sả",
    price: "65.000đ",
    type: "blend",
    img: "https://file.hstatic.net/1000075078/file/46532667445_b6d3447440_z_43d67c814b824d9e9a03e7b6942790cc_grande.jpg",
  },
  {
    id: 4,
    name: "Bạc Xỉu Sữa Đặc",
    price: "45.000đ",
    type: "blend",
    img: "https://images.unsplash.com/photo-1510626176961-4b57d4fbad03?w=1000&q=80&auto=format=fit-crop",
  },
  {
    id: 5,
    name: "Cà phê sữa tươi",
    price: "60.000đ",
    type: "robusta",
    img: "https://cubes-asia.com/storage/blogs/2024-12/5-cach-pha-ca-phe-sua-tuoi-khong-duong-co.jpeg",
  },
  {
    id: 6,
    name: "Nước ép trái cây",
    price: "80.000đ",
    type: "blend",
    img: "https://nepcam.vn/wp-content/uploads/2021/10/cac-loai-do-nuoc-bat-buoc-phai-co-trong-menu-quan-cafe2-630x400.jpeg",
  },
  {
    id: 7,
    name: "Sữa chua trái cây",
    price: "25.000đ",
    type: "blend",
    img: "https://nafotech.com/wp-content/uploads/2020/04/trai-cay.jpg",
  },
  {
    id: 8,
    name: "Double Cheese Longan",
    price: "250.000đ",
    type: "blend",
    img: "https://the350f.com/wp-content/uploads/2025/07/Double-Cheese-Longan-5.jpg",
  },
];

// Render sản phẩm
function renderProducts(list) {
  const el = document.getElementById("product-list");
  el.innerHTML = "";
  list.forEach((p) => {
    const card = document.createElement("div");
    card.className = "product";
    card.innerHTML = `
      <img src="${p.img}" alt="${p.name}" />
      <h3>${p.name}</h3>
      <p class="price">${p.price}</p>
      <p class="desc">Hương vị được tuyển chọn, rang vừa, xay theo yêu cầu.</p>
      <button class="buy" onclick="addToCart(${p.id})">Mua ngay</button>
    `;
    el.appendChild(card);
  });
}

// Filter
function filterProducts(type) {
  const btns = document.querySelectorAll(".filter-btn");
  btns.forEach((b) => b.classList.remove("active"));
  document
    .querySelector(`.filter-btn[onclick*='${type}']`)
    ?.classList.add("active");
  if (type === "all") renderProducts(products);
  else renderProducts(products.filter((p) => p.type === type));
}

// DOM ready
document.addEventListener("DOMContentLoaded", () => {
  renderProducts(products);
  document
    .querySelector(".filter-btn[onclick*='all']")
    ?.classList.add("active");

  const form = document.getElementById("contactForm");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value || "";
    const phone = document.getElementById("phone").value || "";
    alert(`Cảm ơn ${name}! Chúng tôi đã nhận yêu cầu. (Demo)\nSĐT: ${phone}`);
    form.reset();
  });
});

// ======== GIỎ HÀNG ========
let cart = [];
const cartModal = document.getElementById("cartModal");
const cartClose = document.getElementById("cartClose");
const cartItemsDiv = document.getElementById("cartItems");
const cartModalTotal = document.getElementById("cartModalTotal");
const checkoutBtn = document.getElementById("checkoutBtn");

function formatPrice(num) {
  return typeof num === "string" ? num : num.toLocaleString("vi-VN") + "₫";
}
function addToCart(id) {
  const product = products.find((p) => p.id === id);
  if (product) {
    cart.push(product);
    updateCartDisplay();
    cartModal.style.display = "flex"; // mở modal khi thêm
  }
}
function removeFromCart(index) {
  cart.splice(index, 1);
  updateCartDisplay();
}
function updateCartDisplay() {
  cartItemsDiv.innerHTML = "";
  let total = 0;
  cart.forEach((item, index) => {
    const priceNum =
      typeof item.price === "string"
        ? parseInt(item.price.replace(/\D/g, ""))
        : item.price;
    total += priceNum;
    const div = document.createElement("div");
    div.innerHTML = `${item.name} - ${item.price} <button onclick="removeFromCart(${index})">Xóa</button>`;
    cartItemsDiv.appendChild(div);
  });
  cartModalTotal.textContent = formatPrice(total);
}

// Close modal
cartClose.addEventListener("click", () => (cartModal.style.display = "none"));

// Checkout
checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) alert("Giỏ hàng trống!");
  else {
    const method = document.getElementById("paymentMethod").value;
    alert(
      `Thanh toán ${cart.length} sản phẩm, tổng ${cartModalTotal.textContent}\nPhương thức: ${method}`
    );
    cart = [];
    updateCartDisplay();
    cartModal.style.display = "none";
  }
});
