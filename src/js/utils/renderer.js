export function renderNotes(daftarCatatan) {
  const kontainer = document.getElementById("wadah-catatan");

  if (!kontainer) {
    console.error("Kontainer catatan tidak ditemukan.");
    return;
  }

  if (daftarCatatan.length === 0) {
    kontainer.innerHTML =
      '<div class="pesan-kosong">Belum ada catatan. Silakan tambahkan catatan baru!</div>';
    return;
  }

  kontainer.innerHTML = "";

  daftarCatatan.forEach((catatan) => {
    const itemCatatan = document.createElement("item-catatan");
    itemCatatan.setAttribute("id", catatan.id);
    itemCatatan.setAttribute("judul", catatan.title);
    itemCatatan.setAttribute("isi", catatan.body);
    itemCatatan.setAttribute("tanggal", catatan.createdAt);
    itemCatatan.setAttribute("diarsipkan", catatan.archived);
    kontainer.appendChild(itemCatatan);
  });
}
