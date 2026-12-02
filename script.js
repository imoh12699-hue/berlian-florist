
let keranjang = [];

const nomorWhatsApp = "6282188640337";

function rupiah(angka) {
  return "Rp" + angka.toLocaleString("id-ID");
}

function tambahKeranjang(nama, harga) {
  const produkAda = keranjang.find(item => item.nama === nama);

  if (produkAda) {
    produkAda.jumlah++;
  } else {
    keranjang.push({
      nama: nama,
      harga: harga,
      jumlah: 1
    });
  }

  updateJumlah();
  alert(nama + " berhasil dimasukkan ke keranjang!");
}

function updateJumlah() {
  const jumlah = keranjang.reduce(
    (total, item) => total + item.jumlah, 0
  );

  document.getElementById("jumlah").textContent = jumlah;
}

function lihatKeranjang() {
  document.getElementById("cartModal").style.display = "flex";
  tampilkanKeranjang();
}

function tutupKeranjang() {
  document.getElementById("cartModal").style.display = "none";
}

function tampilkanKeranjang() {
  const isi = document.getElementById("isiKeranjang");
  const totalElement = document.getElementById("total");

  if (keranjang.length === 0) {
    isi.textContent = "Keranjang kamu masih kosong.";
    totalElement.textContent = "Rp0";
    return;
  }

  isi.innerHTML = "";
  let total = 0;

  keranjang.forEach((item, index) => {
    total += item.harga * item.jumlah;

    const baris = document.createElement("div");
    baris.className = "cart-item";

    const nama = document.createElement("span");
    nama.textContent =
      item.nama + " × " + item.jumlah + " — " +
      rupiah(item.harga * item.jumlah);

    const hapus = document.createElement("button");
    hapus.textContent = "Hapus";
    hapus.onclick = () => hapusProduk(index);

    baris.appendChild(nama);
    baris.appendChild(hapus);
    isi.appendChild(baris);
  });

  totalElement.textContent = rupiah(total);
}

function hapusProduk(index) {
  keranjang.splice(index, 1);
  updateJumlah();
  tampilkanKeranjang();
}

function checkout() {
  if (keranjang.length === 0) {
    alert("Keranjang masih kosong!");
    return;
  }

  let pesan =
    "Halo BERLIAN FLORIST! Saya ingin memesan:%0A%0A";

  let total = 0;

  keranjang.forEach(item => {
    const subtotal = item.harga * item.jumlah;
    total += subtotal;

    pesan +=
      "- " + item.nama +
      " x" + item.jumlah +
      " = " + rupiah(subtotal) + "%0A";
  });

  pesan += "%0ATotal pesanan: " + rupiah(total);
  pesan += "%0A%0AMohon informasi ketersediaan dan cara pembayarannya.";

  const link =
    "https://wa.me/" + nomorWhatsApp + "?text=" + pesan;

  window.open(link, "_blank");
}

function pesanWhatsApp() {
  const link = "https://wa.me/" + nomorWhatsApp;
  window.open(link, "_blank");
}

function filterProduk() {
  const kata = document
    .getElementById("pencarian")
    .value.toLowerCase();

  const kategori = document
    .getElementById("kategori")
    .value;

  const produk = document.querySelectorAll(".product-card");

  produk.forEach(item => {
    const nama = item.textContent.toLowerCase();
    const jenis = item.dataset.category;

    const cocokNama = nama.includes(kata);
    const cocokKategori =
      kategori === "semua" || kategori === jenis;

    item.style.display =
      cocokNama && cocokKategori ? "" : "none";
  });
}

// Menutup keranjang jika pengguna menekan area luar
document.getElementById("cartModal").addEventListener("click", function(e) {
  if (e.target === this) {
    tutupKeranjang();
  }
});
