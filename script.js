function formatRupiah(angka) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0
    }).format(angka);
}

let semuaProduk = [];
let kategoriAktif = "Semua";

let semuaPesanan = JSON.parse(
    localStorage.getItem("pesananRafli") || "[]"
);

function tampilkanNotif(teks, tipe) {
    $("#pesan")
        .stop(true, true)
        .removeClass("sukses error")
        .addClass(tipe)
        .text(teks)
        .hide()
        .slideDown(300)
        .delay(3000)
        .slideUp(300);
}

// 4. MENAMPILKAN PRODUK (DOM + jQuery fadeIn)
function displayProducts(data) {

    const list = document.getElementById("productList");
    const status = document.getElementById("status");

    list.innerHTML = "";

    if (data.length === 0) {
        status.textContent = "Produk tidak ditemukan.";
        list.innerHTML = "<p>Produk tidak ditemukan.</p>";
        return;
    }

    data.forEach(function(product) {

        const card = document.createElement("div");
        card.className = "product-card";

        // Membuat gambar produk
        const imageBox = document.createElement("div");
        imageBox.className = "product-image";

        const image = document.createElement("img");

        image.src = product.image;
        image.alt = product.name;
        image.loading = "lazy";

        // Jika gambar tidak ditemukan
        image.onerror = function() {
            imageBox.innerHTML =
                '<div class="image-error">Gambar tidak ditemukan</div>';

            console.error("Gambar gagal dimuat:", product.image);
        };

        imageBox.appendChild(image);

        // Informasi produk
        const info = document.createElement("div");
        info.className = "product-info";

        const title = document.createElement("h3");
        title.textContent = product.name;

        const category = document.createElement("span");
        category.className = "category";
        category.textContent = product.category;

        const description = document.createElement("p");
        description.textContent = product.description;

        const price = document.createElement("p");
        price.className = "price";
        price.textContent = formatRupiah(product.price);

        const button = document.createElement("button");
        button.className = "add-btn";
        button.textContent = "Pilih Produk";
        button.dataset.id = product.id;

        info.appendChild(title);
        info.appendChild(category);
        info.appendChild(description);
        info.appendChild(price);
        info.appendChild(button);

        card.appendChild(imageBox);
        card.appendChild(info);

        list.appendChild(card);

    });

    // Efek jQuery: kartu muncul perlahan
    $("#productList .product-card").hide().fadeIn(400);

    status.textContent =
        data.length + " produk berhasil ditampilkan.";
}


// 5. MEMUAT PRODUCTS.JSON (AJAX jQuery)
function loadProducts() {

    $("#status").text("Memuat produk...");

    $.getJSON("./products.json")

        .done(function(data) {

            semuaProduk = data;

            console.log("Produk berhasil dimuat:", semuaProduk);

            displayProducts(semuaProduk);

            // Mengisi pilihan produk pada formulir
            const $select = $("#pilihProduk");

            semuaProduk.forEach(function(product) {
                $select.append(
                    $("<option>")
                        .val(product.id)
                        .text(product.name + " - " + formatRupiah(product.price))
                );
            });

        })

        .fail(function(xhr, textStatus, error) {

            console.error("AJAX gagal:", textStatus, error);

            $("#status").text("Gagal memuat produk. Periksa products.json.");

            $("#productList").html("<p>Produk belum dapat ditampilkan.</p>");

        });
}

// 6. PENCARIAN PRODUK
function searchProducts() {

    $("#search").on("input", function() {

        const keyword = $(this).val().toLowerCase();

        const hasil = semuaProduk.filter(function(product) {

            const cocokNama =
                product.name.toLowerCase().includes(keyword);

            const cocokKategori =
                kategoriAktif === "Semua" ||
                product.category.toLowerCase() ===
                kategoriAktif.toLowerCase();

            return cocokNama && cocokKategori;

        });

        displayProducts(hasil);

    });

}


// ======================================
// 7. FILTER KATEGORI
// ======================================

function filterProducts() {

    $(".filter").on("click", function() {

        $(".filter").removeClass("active");
        $(this).addClass("active");

        kategoriAktif = $(this).data("category");

        const keyword = $("#search").val().toLowerCase();

        const hasil = semuaProduk.filter(function(product) {

            const cocokKategori =
                kategoriAktif === "Semua" ||
                product.category.toLowerCase() ===
                String(kategoriAktif).toLowerCase();

            const cocokNama =
                product.name.toLowerCase().includes(keyword);

            return cocokKategori && cocokNama;

        });

        displayProducts(hasil);

    });

}


// ======================================
// 8. TOMBOL PILIH PRODUK
// ======================================

$("#productList").on("click", ".add-btn", function() {

    const id = Number($(this).data("id"));

    $("#pilihProduk").val(id);

    document.getElementById("form-pesanan")
        .scrollIntoView({ behavior: "smooth" });

});


// ======================================
// 9. MENYIMPAN PESANAN (validasi + notifikasi)
// ======================================

$("#orderForm").on("submit", function(event) {

    event.preventDefault();

    const nama = $("#nama").val().trim();
    const email = $("#email").val().trim();
    const telepon = $("#telepon").val().trim();
    const idProduk = Number($("#pilihProduk").val());
    const jumlah = Number($("#jumlah").val());
    const catatan = $("#catatan").val();

    // Validasi input
    if (nama.length < 3) {
        tampilkanNotif("Nama minimal 3 karakter.", "error");
        return;
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
        tampilkanNotif("Format email tidak valid.", "error");
        return;
    }

    if (!/^08\d{8,11}$/.test(telepon)) {
        tampilkanNotif(
            "Nomor telepon harus diawali 08 dan terdiri dari 10-13 digit.",
            "error"
        );
        return;
    }

    const product = semuaProduk.find(function(item) {
        return item.id === idProduk;
    });

    if (!product || jumlah < 1) {
        tampilkanNotif("Silakan pilih produk dan jumlah yang benar.", "error");
        return;
    }

    const pesananBaru = {
        id: Date.now(),
        nama: nama,
        email: email,
        telepon: telepon,
        produk: product.name,
        jumlah: jumlah,
        catatan: catatan
    };

    semuaPesanan.push(pesananBaru);

    localStorage.setItem("pesananRafli", JSON.stringify(semuaPesanan));

    tampilkanNotif("Pesanan berhasil disimpan!", "sukses");

    this.reset();

    $("#jumlah").val(1);

    tampilkanPesanan();

});


// ======================================
// 10. MENAMPILKAN DAFTAR PESANAN
// ======================================

function tampilkanPesanan() {

    const daftar = document.getElementById("daftarPesanan");

    $("#jumlahPesanan").text(semuaPesanan.length + " pesanan");

    daftar.innerHTML = "";

    if (semuaPesanan.length === 0) {

        daftar.innerHTML = `
            <tr>
                <td colspan="5">Belum ada pesanan.</td>
            </tr>
        `;

        return;
    }

    semuaPesanan.forEach(function(pesanan) {

        const row = document.createElement("tr");

        const data = [
            pesanan.nama,
            pesanan.produk,
            pesanan.jumlah,
            pesanan.telepon
        ];

        data.forEach(function(value) {

            const td = document.createElement("td");
            td.textContent = value;
            row.appendChild(td);

        });

        const aksi = document.createElement("td");

        const hapus = document.createElement("button");

        hapus.className = "delete-btn";
        hapus.textContent = "Hapus";
        hapus.dataset.id = pesanan.id;

        aksi.appendChild(hapus);
        row.appendChild(aksi);

        // Efek jQuery: baris muncul perlahan
        $(row).hide().appendTo(daftar).fadeIn(300);

    });

}


// ======================================
// 11. MENGHAPUS PESANAN (efek fadeOut)
// ======================================

$("#daftarPesanan").on("click", ".delete-btn", function() {

    const id = Number($(this).data("id"));

    $(this).closest("tr").fadeOut(300, function() {

        semuaPesanan = semuaPesanan.filter(function(item) {
            return item.id !== id;
        });

        localStorage.setItem("pesananRafli", JSON.stringify(semuaPesanan));

        tampilkanPesanan();

    });

});


// ======================================
// 12. MENU RESPONSIVE
// ======================================

$("#menuBtn").on("click", function() {
    $("#menu").toggleClass("open");
});


// ======================================
// 13. MENJALANKAN SEMUA FUNGSI
// ======================================

$(document).ready(function() {

    loadProducts();

    searchProducts();

    filterProducts();

    tampilkanPesanan();

});