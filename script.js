let daftar = [];
let total = 0;

// Tambah barang ke daftar
function tambahBarang() {
  const nama = document.getElementById('namaBarang').value.trim();
  const harga = parseInt(document.getElementById('hargaBarang').value);

  if (nama === '' || isNaN(harga) || harga <= 0) {
    alert('Masukkan nama dan harga barang yang valid!');
    return;
  }

  daftar.push({ nama, harga });
  total += harga;

  tampilkanBarang();

  // Reset input
  document.getElementById('namaBarang').value = '';
  document.getElementById('hargaBarang').value = '';
}

// Tampilkan daftar barang
function tampilkanBarang() {
  const list = document.getElementById('daftarBarang');
  list.innerHTML = '';

  daftar.map((item, index) => {
    const li = document.createElement('li');
    li.innerHTML = `
      <span>${index + 1}. ${item.nama}</span>
      <span>Rp ${item.harga}</span>
      <button class="hapusBtn" onclick="hapusBarang(${index})">❌</button>
    `;
    list.appendChild(li);
  });

  document.getElementById('totalHarga').textContent = total.toLocaleString('id-ID');
}

// Hapus barang dari daftar
function hapusBarang(index) {
  total -= daftar[index].harga;
  daftar.splice(index, 1);
  tampilkanBarang();
}

// Hitung diskon
function hitungDiskon() {
  let diskon = 0;

  if (total >= 100000) {
    diskon = 0.2;
  } else if (total >= 50000) {
    diskon = 0.1;
  }

  const potongan = total * diskon;
  const totalAkhir = total - potongan;

  document.getElementById('hasilDiskon').textContent =
    `Diskon ${diskon * 100}% → Total Bayar: Rp ${totalAkhir.toLocaleString('id-ID')}`;
}

