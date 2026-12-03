/* =====================================================
   BÁNH MÌ VIỆT NAM
   SCRIPT.JS - CHỨC NĂNG CHUNG TOÀN WEBSITE
===================================================== */

/* =====================================================
   1. DỮ LIỆU SẢN PHẨM
===================================================== */

const PRODUCTS = [
  {
    id: 1,
    name: "Bánh mì thịt nướng",
    price: 25000,
    image: "images/banhmi1.jpg",
    images: ["images/banhmi1.jpg", "images/banhmi1-2.jpg"],
    description:
      "Bánh mì giòn rụm kết hợp thịt nướng thơm ngon, rau tươi và nước sốt đậm đà.",
  },
  {
    id: 2,
    name: "Bánh mì chả",
    price: 30000,
    image: "images/banhmi2.jpg",
    images: ["images/banhmi2.jpg", "images/banhmi2-2.jpg"],
    description:
      "Bánh mì chả truyền thống với lớp vỏ giòn và phần nhân thơm ngon.",
  },
  {
    id: 3,
    name: "Bánh mì xíu mại",
    price: 25000,
    image: "images/banhmi3.jpg",
    images: ["images/banhmi3.jpg", "images/banhmi3-2.jpg"],
    description: "Xíu mại mềm thơm kết hợp nước sốt đặc biệt và rau ăn kèm.",
  },
  {
    id: 4,
    name: "Bánh mì giò thủ",
    price: 25000,
    image: "images/banhmi4.jpg",
    images: ["images/banhmi4.jpg", "images/banhmi4-2.jpg"],
    description: "Nhân giò thủ đậm vị, kết hợp bánh mì nóng giòn.",
  },
  {
    id: 5,
    name: "Bánh mì trứng",
    price: 20000,
    image: "images/banhmi5.jpg",
    images: ["images/banhmi5.jpg", "images/banhmi5-2.jpg"],
    description: "Bánh mì trứng thơm ngon, đơn giản nhưng đầy đủ hương vị.",
  },
  {
    id: 6,
    name: "Bánh mì đặc biệt",
    price: 40000,
    image: "images/banhmi6.jpg",
    images: ["images/banhmi6.jpg", "images/banhmi6-2.jpg"],
    description:
      "Sự kết hợp nhiều loại nhân hấp dẫn, mang đến hương vị đặc biệt.",
  },
];

/* =====================================================
   2. TÊN CÁC KHÓA LƯU TRỮ
===================================================== */

const CART_KEY = "banhMiCart";
const ORDER_KEY = "banhMiOrders";

/* =====================================================
   3. HÀM HỖ TRỢ
===================================================== */

// Định dạng tiền Việt Nam
function formatMoney(number) {
  return Number(number || 0).toLocaleString("vi-VN") + "đ";
}

// Lấy sản phẩm theo ID
function getProductById(id) {
  return PRODUCTS.find((product) => product.id === Number(id));
}

// Chống chèn HTML không an toàn khi hiển thị dữ liệu
function escapeHTML(value) {
  return String(value ?? "").replace(
    /[&<>"']/g,
    (char) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;",
      })[char],
  );
}

// Đọc dữ liệu giỏ hàng
function getCart() {
  try {
    const cart = JSON.parse(localStorage.getItem(CART_KEY));
    return Array.isArray(cart) ? cart : [];
  } catch {
    return [];
  }
}

// Lưu dữ liệu giỏ hàng
function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
}

// Đọc danh sách đơn hàng
function getOrders() {
  try {
    const orders = JSON.parse(localStorage.getItem(ORDER_KEY));
    return Array.isArray(orders) ? orders : [];
  } catch {
    return [];
  }
}

// Lưu danh sách đơn hàng
function saveOrders(orders) {
  localStorage.setItem(ORDER_KEY, JSON.stringify(orders));
}

/* =====================================================
   4. CẬP NHẬT SỐ LƯỢNG GIỎ HÀNG
===================================================== */

function updateCartCount() {
  const cart = getCart();

  const totalQuantity = cart.reduce(
    (total, item) => total + Number(item.quantity || 0),
    0,
  );

  document.querySelectorAll(".cart-count").forEach((element) => {
    element.textContent = totalQuantity;
  });
}

/* =====================================================
   5. THÊM SẢN PHẨM VÀO GIỎ HÀNG
===================================================== */

function addToCart(productId, quantity = 1) {
  const product = getProductById(productId);

  if (!product) {
    alert("Không tìm thấy sản phẩm!");
    return;
  }

  const amount = Math.max(1, Number(quantity) || 1);
  const cart = getCart();

  const existingProduct = cart.find((item) => Number(item.id) === product.id);

  if (existingProduct) {
    existingProduct.quantity += amount;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: amount,
    });
  }

  saveCart(cart);

  alert("Đã thêm " + product.name + " vào giỏ hàng!");
}

/* =====================================================
   6. TẠO THẺ SẢN PHẨM
===================================================== */

function getProductCard(product) {
  return `
        <div class="product-card">

            <a href="detail.html?id=${product.id}">
                <img
                    src="${escapeHTML(product.image)}"
                    alt="${escapeHTML(product.name)}"
                    onerror="this.src='https://placehold.co/600x400?text=Banh+Mi'"
                >
            </a>

            <h3>${escapeHTML(product.name)}</h3>

            <p>${escapeHTML(product.description)}</p>

            <div class="price">
                ${formatMoney(product.price)}
            </div>

            <a href="detail.html?id=${product.id}" class="btn">
                XEM CHI TIẾT
            </a>

            <button
                type="button"
                class="btn add-cart-btn"
                data-id="${product.id}">
                THÊM VÀO GIỎ
            </button>

        </div>
    `;
}

/* =====================================================
   7. HIỂN THỊ SẢN PHẨM TRANG CHỦ
===================================================== */

function renderFeaturedProducts() {
  const container = document.getElementById("featuredProducts");

  if (!container) return;

  container.innerHTML = PRODUCTS.slice(0, 3)
    .map((product) => getProductCard(product))
    .join("");
}

/* =====================================================
   8. HIỂN THỊ TẤT CẢ SẢN PHẨM
===================================================== */

function renderProductList() {
  const container = document.getElementById("productList");

  if (!container) return;

  container.innerHTML = PRODUCTS.map((product) => getProductCard(product)).join(
    "",
  );
}

/* =====================================================
   9. TRANG CHI TIẾT SẢN PHẨM
===================================================== */

function renderProductDetail() {
  const container = document.getElementById("productDetail");

  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const productId = params.get("id");
  const product = getProductById(productId);

  if (!product) {
    container.innerHTML = `
            <div class="empty-state">
                <h2>Không tìm thấy sản phẩm!</h2>
                <a href="product.html" class="btn">
                    Quay lại thực đơn
                </a>
            </div>
        `;
    return;
  }

  const images = product.images || [product.image];

  container.innerHTML = `
        <div class="detail-gallery">

            <img
                id="mainProductImage"
                src="${escapeHTML(images[0])}"
                alt="${escapeHTML(product.name)}"
                onerror="this.src='https://placehold.co/600x400?text=Banh+Mi'"
            >

            <div class="detail-thumbnails">
                ${images
                  .map(
                    (image, index) => `
                    <button
                        type="button"
                        class="thumbnail-btn"
                        data-image="${escapeHTML(image)}">
                        <img
                            src="${escapeHTML(image)}"
                            alt="${escapeHTML(product.name)} - ${index + 1}"
                        >
                    </button>
                `,
                  )
                  .join("")}
            </div>

        </div>

        <div class="detail-information">

            <h2>${escapeHTML(product.name)}</h2>

            <p class="price">${formatMoney(product.price)}</p>

            <p>${escapeHTML(product.description)}</p>

            <p>✓ Nguyên liệu tươi ngon</p>
            <p>✓ Chế biến mỗi ngày</p>
            <p>✓ Hương vị truyền thống</p>

            <label for="detailQuantity">Số lượng:</label>

            <input
                type="number"
                id="detailQuantity"
                value="1"
                min="1"
                max="99"
            >

            <button
                type="button"
                class="btn"
                id="detailAddCart"
                data-id="${product.id}">
                THÊM VÀO GIỎ HÀNG
            </button>

            <a href="cart.html" class="btn">
                XEM GIỎ HÀNG
            </a>

        </div>
    `;
}

/* =====================================================
   10. HIỂN THỊ GIỎ HÀNG
===================================================== */

function renderCart() {
  const container = document.getElementById("cartItems");
  const summary = document.getElementById("cartSummary");

  if (!container || !summary) return;

  const cart = getCart();

  if (cart.length === 0) {
    container.innerHTML = `
            <div class="empty-state">
                <h2>Giỏ hàng đang trống!</h2>
                <p>Hãy chọn những món bánh mì yêu thích nhé.</p>
                <a href="product.html" class="btn">
                    MUA HÀNG NGAY
                </a>
            </div>
        `;

    summary.innerHTML = "";
    return;
  }

  container.innerHTML = cart
    .map(
      (item) => `
        <div class="cart-item">

            <img
                src="${escapeHTML(item.image)}"
                alt="${escapeHTML(item.name)}"
                onerror="this.src='https://placehold.co/200x150?text=Banh+Mi'"
            >

            <div class="cart-item-info">
                <h3>${escapeHTML(item.name)}</h3>

                <p>${formatMoney(item.price)}</p>

                <label>
                    Số lượng:
                    <input
                        type="number"
                        min="1"
                        max="99"
                        value="${Number(item.quantity)}"
                        class="cart-quantity"
                        data-id="${Number(item.id)}"
                    >
                </label>

                <p>
                    Thành tiền:
                    <strong>
                        ${formatMoney(item.price * item.quantity)}
                    </strong>
                </p>

                <button
                    type="button"
                    class="delete-order remove-cart-item"
                    data-id="${Number(item.id)}">
                    XÓA
                </button>
            </div>

        </div>
    `,
    )
    .join("");

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  summary.innerHTML = `
        <h3>TỔNG THANH TOÁN</h3>
        <p>Số loại sản phẩm: ${cart.length}</p>
        <h2>${formatMoney(total)}</h2>
    `;
}

/* =====================================================
   11. CẬP NHẬT SỐ LƯỢNG SẢN PHẨM
===================================================== */

function updateCartQuantity(productId, quantity) {
  const cart = getCart();

  const item = cart.find((product) => Number(product.id) === Number(productId));

  if (!item) return;

  item.quantity = Math.max(1, Math.min(99, Number(quantity) || 1));

  saveCart(cart);
  renderCart();
}

/* =====================================================
   12. XÓA SẢN PHẨM KHỎI GIỎ HÀNG
===================================================== */

function removeCartItem(productId) {
  const cart = getCart().filter(
    (item) => Number(item.id) !== Number(productId),
  );

  saveCart(cart);
  renderCart();
}

/* =====================================================
   13. HIỂN THỊ TỔNG TIỀN THANH TOÁN
===================================================== */

function renderCheckoutSummary() {
  const container = document.getElementById("checkoutSummary");

  if (!container) return;

  const cart = getCart();

  if (cart.length === 0) {
    container.innerHTML = `
            <p>Giỏ hàng của bạn đang trống.</p>
            <a href="product.html" class="btn">Chọn sản phẩm</a>
        `;
    return;
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  container.innerHTML = `
        <h3>ĐƠN HÀNG CỦA BẠN</h3>

        ${cart
          .map(
            (item) => `
            <p>
                ${escapeHTML(item.name)}
                x ${item.quantity}
                — ${formatMoney(item.price * item.quantity)}
            </p>
        `,
          )
          .join("")}

        <h2>Tổng tiền: ${formatMoney(total)}</h2>
    `;
}

/* =====================================================
   14. XỬ LÝ ĐẶT HÀNG
===================================================== */

function handleCheckout(event) {
  event.preventDefault();

  const cart = getCart();

  if (cart.length === 0) {
    alert("Giỏ hàng đang trống!");
    window.location.href = "product.html";
    return;
  }

  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const address = document.getElementById("customerAddress").value.trim();
  const note = document.getElementById("customerNote").value.trim();

  const payment = document.querySelector('input[name="payment"]:checked');

  if (!name || !phone || !address) {
    alert("Vui lòng nhập đầy đủ thông tin khách hàng!");
    return;
  }

  if (!/^[0-9+\s.-]{9,15}$/.test(phone)) {
    alert("Số điện thoại chưa hợp lệ!");
    return;
  }

  if (!payment) {
    alert("Vui lòng chọn phương thức thanh toán!");
    return;
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const orders = getOrders();

  const order = {
    id: "BM" + Date.now(),
    customerName: name,
    customerPhone: phone,
    customerAddress: address,
    customerNote: note,
    payment: payment.value,
    items: cart.map((item) => ({ ...item })),
    total: total,
    status: "Chờ xác nhận",
    createdAt: new Date().toLocaleString("vi-VN"),
  };

  orders.unshift(order);

  saveOrders(orders);

  // Xóa giỏ hàng sau khi đặt hàng thành công
  saveCart([]);

  alert(
    "Đặt hàng thành công!\n" +
      "Mã đơn hàng: " +
      order.id +
      "\nTổng tiền: " +
      formatMoney(total),
  );

  window.location.href = "index.html";
}

/* =====================================================
   15. FORM LIÊN HỆ
===================================================== */

function handleContactForm(event) {
  event.preventDefault();

  alert("Cảm ơn bạn đã gửi lời nhắn đến Bánh Mì Việt Nam!");

  event.target.reset();
}

/* =====================================================
   16. XỬ LÝ SỰ KIỆN TOÀN WEBSITE
===================================================== */

document.addEventListener("click", function (event) {
  // Thêm sản phẩm vào giỏ
  const addButton = event.target.closest(".add-cart-btn");

  if (addButton) {
    addToCart(addButton.dataset.id);
    return;
  }

  // Thêm sản phẩm từ trang chi tiết
  const detailButton = event.target.closest("#detailAddCart");

  if (detailButton) {
    const quantity = document.getElementById("detailQuantity").value;
    addToCart(detailButton.dataset.id, quantity);
    return;
  }

  // Xóa sản phẩm trong giỏ
  const removeButton = event.target.closest(".remove-cart-item");

  if (removeButton) {
    if (confirm("Bạn có chắc muốn xóa sản phẩm này?")) {
      removeCartItem(removeButton.dataset.id);
    }
    return;
  }

  // Chọn ảnh nhỏ ở trang chi tiết
  const thumbnail = event.target.closest(".thumbnail-btn");

  if (thumbnail) {
    const mainImage = document.getElementById("mainProductImage");

    if (mainImage) {
      mainImage.src = thumbnail.dataset.image;
    }
  }
});

// Cập nhật số lượng giỏ hàng
document.addEventListener("change", function (event) {
  if (event.target.classList.contains("cart-quantity")) {
    updateCartQuantity(event.target.dataset.id, event.target.value);
  }
});

// Xử lý thanh toán
const checkoutForm = document.getElementById("checkoutForm");

if (checkoutForm) {
  checkoutForm.addEventListener("submit", handleCheckout);
}

// Xử lý liên hệ
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", handleContactForm);
}

/* =====================================================
   17. KHỞI CHẠY CHỨC NĂNG KHI MỞ TRANG
===================================================== */

document.addEventListener("DOMContentLoaded", function () {
  updateCartCount();

  renderFeaturedProducts();

  renderProductList();

  renderProductDetail();

  renderCart();

  renderCheckoutSummary();
});
