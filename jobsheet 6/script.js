// Array untuk menampung item keranjang belanja
let cart = [];

// Event listener saat tombol "Beli Sekarang" diklik
document.addEventListener("DOMContentLoaded", () => {
    const buyButtons = document.querySelectorAll(".btn-beli");

    buyButtons.forEach(button => {
        button.addEventListener("click", (e) => {
            const name = e.target.getAttribute("data-name") || e.target.closest("button").getAttribute("data-name");
            const price = parseInt(e.target.getAttribute("data-price") || e.target.closest("button").getAttribute("data-price"));

            // Tambahkan produk ke dalam array cart
            cart.push({ name, price });

            // Perbarui tampilan badge counter & isi modal keranjang
            updateCartUI();

            // Berikan umpan balik interaktif sederhana (opsional: alert kecil / console)
            console.log(`Produk berhasil ditambahkan: ${name}`);
        });
    });
});

// Fungsi untuk memperbarui antarmuka keranjang (Badge & Daftar Item di Modal)
function updateCartUI() {
    const cartCounter = document.getElementById("cart-counter");
    const cartItemsList = document.getElementById("cart-items-list");
    const cartTotal = document.getElementById("cart-total");

    // 1. Perbarui jumlah badge counter
    cartCounter.textContent = cart.length;

    // 2. Kosongkan list item di modal
    cartItemsList.innerHTML = "";

    if (cart.length === 0) {
        cartItemsList.innerHTML = `<li class="list-group-item text-muted text-center">Keranjang masih kosong.</li>`;
        cartTotal.textContent = "Rp 0";
        return;
    }

    let totalSum = 0;

    // 3. Render ulang item keranjang dan hitung total harga
    cart.forEach((item, index) => {
        totalSum += item.price;

        const listItem = document.createElement("li");
        listItem.className = "list-group-item d-flex justify-content-between align-items-center";
        listItem.innerHTML = `
            <div>
                <h6 class="my-0">${item.name}</h6>
                <small class="text-muted">Rp ${item.price.toLocaleString("id-ID")}</small>
            </div>
            <button class="btn btn-sm btn-outline-danger" onclick="removeItem(${index})"><i class="bi bi-trash"></i></button>
        `;
        cartItemsList.appendChild(listItem);
    });

    // 4. Tampilkan total harga format Rupiah
    cartTotal.textContent = `Rp ${totalSum.toLocaleString("id-ID")}`;
}

// Fungsi untuk menghapus item dari keranjang berdasarkan indeks
function removeItem(index) {
    cart.splice(index, 1);
    updateCartUI();
}

// Fungsi tombol checkout
function checkout() {
    if (cart.length === 0) {
        alert("Keranjang belanja Anda masih kosong!");
        return;
    }
    alert("Terima kasih! Pesanan Anda berhasil diproses.");
    cart = [];
    updateCartUI();
    
    // Tutup modal secara otomatis menggunakan Bootstrap 5 Modal API
    const cartModalEl = document.getElementById('cartModal');
    const modalInstance = bootstrap.Modal.getInstance(cartModalEl);
    if (modalInstance) {
        modalInstance.hide();
    }
}