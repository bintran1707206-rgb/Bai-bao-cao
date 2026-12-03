
/* =====================================================
   BÁNH MÌ VIỆT NAM
   ADMIN.JS - QUẢN LÝ ĐƠN HÀNG
===================================================== */


/* =====================================================
   1. LẤY DỮ LIỆU ĐƠN HÀNG
===================================================== */

function getAdminOrders() {
    try {
        const orders = JSON.parse(
            localStorage.getItem("banhMiOrders")
        );

        return Array.isArray(orders) ? orders : [];
    } catch {
        return [];
    }
}


/* =====================================================
   2. LƯU DỮ LIỆU ĐƠN HÀNG
===================================================== */

function saveAdminOrders(orders) {
    localStorage.setItem(
        "banhMiOrders",
        JSON.stringify(orders)
    );
}


/* =====================================================
   3. ĐỊNH DẠNG TIỀN
===================================================== */

function adminFormatMoney(number) {
    return Number(number || 0).toLocaleString("vi-VN") + "đ";
}


/* =====================================================
   4. CHỐNG CHÈN HTML KHÔNG AN TOÀN
===================================================== */

function adminEscapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}


/* =====================================================
   5. HIỂN THỊ THỐNG KÊ ĐƠN HÀNG
===================================================== */

function renderOrderStatistics() {

    const orders = getAdminOrders();

    const totalOrders = document.getElementById("totalOrders");
    const pendingOrders = document.getElementById("pendingOrders");
    const completedOrders = document.getElementById("completedOrders");

    if (!totalOrders || !pendingOrders || !completedOrders) {
        return;
    }

    const pending = orders.filter(
        order => order.status === "Chờ xác nhận"
    ).length;

    const completed = orders.filter(
        order => order.status === "Hoàn thành"
    ).length;

    totalOrders.textContent = orders.length;
    pendingOrders.textContent = pending;
    completedOrders.textContent = completed;
}


/* =====================================================
   6. HIỂN THỊ MỘT ĐƠN HÀNG
===================================================== */

function createOrderCard(order) {

    const items = Array.isArray(order.items) ? order.items : [];

    const productsHTML = items.map(item => `
        <li>
            ${adminEscapeHTML(item.name)}
            x ${Number(item.quantity || 0)}
            — ${adminFormatMoney(
                Number(item.price || 0) * Number(item.quantity || 0)
            )}
        </li>
    `).join("");

    const statuses = [
        "Chờ xác nhận",
        "Đang chuẩn bị",
        "Đang giao",
        "Hoàn thành",
        "Đã hủy"
    ];

    return `
        <div class="order-card">

            <h3>ĐƠN HÀNG #${adminEscapeHTML(order.id)}</h3>

            <p>
                <strong>Khách hàng:</strong>
                ${adminEscapeHTML(order.customerName)}
            </p>

            <p>
                <strong>Số điện thoại:</strong>
                ${adminEscapeHTML(order.customerPhone)}
            </p>

            <p>
                <strong>Địa chỉ:</strong>
                ${adminEscapeHTML(order.customerAddress)}
            </p>

            <p>
                <strong>Ghi chú:</strong>
                ${adminEscapeHTML(order.customerNote || "Không có")}
            </p>

            <p>
                <strong>Thanh toán:</strong>
                ${adminEscapeHTML(order.payment)}
            </p>

            <p>
                <strong>Ngày đặt:</strong>
                ${adminEscapeHTML(order.createdAt)}
            </p>

            <h4>SẢN PHẨM ĐÃ ĐẶT</h4>

            <ul class="order-items">
                ${productsHTML}
            </ul>

            <h3>
                TỔNG TIỀN:
                ${adminFormatMoney(order.total)}
            </h3>

            <div class="order-management">

                <label>
                    Trạng thái đơn hàng:
                </label>

                <select
                    class="order-status"
                    data-id="${adminEscapeHTML(order.id)}">

                    ${statuses.map(status => `
                        <option
                            value="${status}"
                            ${order.status === status ? "selected" : ""}>
                            ${status}
                        </option>
                    `).join("")}

                </select>

                <button
                    type="button"
                    class="delete-order"
                    data-id="${adminEscapeHTML(order.id)}">
                    XÓA ĐƠN HÀNG
                </button>

            </div>

        </div>
    `;
}


/* =====================================================
   7. HIỂN THỊ DANH SÁCH ĐƠN HÀNG
===================================================== */

function renderAdminOrders() {

    const container = document.getElementById("adminOrderList");
    const emptyMessage = document.getElementById("noOrders");

    if (!container || !emptyMessage) return;

    const orders = getAdminOrders();

    const searchInput = document.getElementById("orderSearch");
    const statusFilter = document.getElementById("statusFilter");

    const keyword = searchInput
        ? searchInput.value.trim().toLowerCase()
        : "";

    const selectedStatus = statusFilter
        ? statusFilter.value
        : "all";

    const filteredOrders = orders.filter(order => {

        const customerName = String(order.customerName || "").toLowerCase();
        const customerPhone = String(order.customerPhone || "").toLowerCase();
        const orderId = String(order.id || "").toLowerCase();

        const matchesSearch =
            customerName.includes(keyword) ||
            customerPhone.includes(keyword) ||
            orderId.includes(keyword);

        const matchesStatus =
            selectedStatus === "all" ||
            order.status === selectedStatus;

        return matchesSearch && matchesStatus;
    });

    container.innerHTML = filteredOrders
        .map(order => createOrderCard(order))
        .join("");

    emptyMessage.hidden = filteredOrders.length !== 0;

    if (filteredOrders.length === 0) {
        emptyMessage.textContent = orders.length === 0
            ? "Hiện chưa có đơn hàng nào."
            : "Không tìm thấy đơn hàng phù hợp.";
    }
}


/* =====================================================
   8. CẬP NHẬT TRẠNG THÁI ĐƠN HÀNG
===================================================== */

function updateOrderStatus(orderId, newStatus) {

    const orders = getAdminOrders();

    const order = orders.find(
        item => String(item.id) === String(orderId)
    );

    if (!order) {
        alert("Không tìm thấy đơn hàng!");
        return;
    }

    order.status = newStatus;

    saveAdminOrders(orders);

    renderOrderStatistics();
    renderAdminOrders();
}


/* =====================================================
   9. XÓA ĐƠN HÀNG
===================================================== */

function deleteAdminOrder(orderId) {

    const confirmDelete = confirm(
        "Bạn có chắc chắn muốn xóa đơn hàng này không?"
    );

    if (!confirmDelete) return;

    const orders = getAdminOrders();

    const newOrders = orders.filter(
        order => String(order.id) !== String(orderId)
    );

    saveAdminOrders(newOrders);

    renderOrderStatistics();
    renderAdminOrders();

    alert("Đã xóa đơn hàng!");
}


/* =====================================================
   10. TÌM KIẾM ĐƠN HÀNG
===================================================== */

const orderSearch = document.getElementById("orderSearch");

if (orderSearch) {
    orderSearch.addEventListener("input", function() {
        renderAdminOrders();
    });
}


/* =====================================================
   11. LỌC THEO TRẠNG THÁI
===================================================== */

const statusFilter = document.getElementById("statusFilter");

if (statusFilter) {
    statusFilter.addEventListener("change", function() {
        renderAdminOrders();
    });
}


/* =====================================================
   12. SỰ KIỆN CẬP NHẬT VÀ XÓA ĐƠN
===================================================== */

document.addEventListener("change", function(event) {

    if (event.target.classList.contains("order-status")) {

        updateOrderStatus(
            event.target.dataset.id,
            event.target.value
        );
    }
});


document.addEventListener("click", function(event) {

    const deleteButton = event.target.closest(".delete-order");

    if (!deleteButton) return;

    deleteAdminOrder(deleteButton.dataset.id);
});


/* =====================================================
   13. KHỞI ĐỘNG TRANG QUẢN TRỊ
===================================================== */

document.addEventListener("DOMContentLoaded", function() {

    renderOrderStatistics();

    renderAdminOrders();

});