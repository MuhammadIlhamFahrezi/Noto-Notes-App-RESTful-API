import "../styles.css";
import * as api from "./data/api.js";
import { renderNotes } from "./utils/renderer.js";
import {
  AppBar,
  ItemCatatan,
  FormCatatan,
  AppFooter,
} from "./views/components.js";
import "./views/loading-indicator.js";
import Swal from "sweetalert2";

let currentView = "daftar";

const tampilkanLoading = () => {
  document.querySelector("loading-indicator").show();
};

const sembunyikanLoading = () => {
  document.querySelector("loading-indicator").hide();
};

const jalankanAplikasi = async () => {
  tampilkanLoading();
  try {
    const daftarCatatan =
      currentView === "arsip"
        ? await api.ambilCatatanArsip()
        : await api.ambilCatatan();
    renderNotes(daftarCatatan);
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: `Gagal memuat catatan: ${error.message}`,
    });
  } finally {
    sembunyikanLoading();
  }
};

const tambahCatatan = async (title, body) => {
  tampilkanLoading();
  try {
    await api.buatCatatan({ title, body });
    if (currentView !== "daftar") {
      currentView = "daftar";
    }
    jalankanAplikasi();
    Swal.fire({
      icon: "success",
      title: "Berhasil!",
      text: "Catatan baru berhasil ditambahkan.",
      timer: 1500,
      showConfirmButton: false,
    });
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: `Gagal menambah catatan: ${error.message}`,
    });
  } finally {
    sembunyikanLoading();
  }
};

customElements.define("app-bar", AppBar);
customElements.define("item-catatan", ItemCatatan);
customElements.define("form-catatan", FormCatatan);
customElements.define("app-footer", AppFooter);

document.addEventListener("DOMContentLoaded", () => {
  jalankanAplikasi();

  const formCatatan = document.querySelector("form-catatan");
  if (formCatatan) {
    formCatatan.onNoteSubmit = tambahCatatan;
  }
});

document.addEventListener("change-view", (event) => {
  const view = event.detail.view;
  if (view !== currentView && (view === "daftar" || view === "arsip")) {
    currentView = view;
    jalankanAplikasi();
  }
});

document.addEventListener("note-deleted", async (event) => {
  const noteId = event.detail.noteId;
  tampilkanLoading();
  try {
    await api.hapusCatatan(noteId);
    jalankanAplikasi();
    Swal.fire({
      icon: "success",
      title: "Dihapus!",
      text: "Catatan berhasil dihapus.",
      timer: 1500,
      showConfirmButton: false,
    });
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Gagal Menghapus",
      text: error.message,
    });
  } finally {
    sembunyikanLoading();
  }
});

document.addEventListener("note-archived-toggled", async (event) => {
  const { noteId, isArchived } = event.detail;
  tampilkanLoading();
  try {
    if (isArchived) {
      await api.batalArsipCatatan(noteId);
      Swal.fire({
        icon: "success",
        title: "Berhasil!",
        text: "Catatan berhasil dipindahkan dari arsip.",
        timer: 1500,
        showConfirmButton: false,
      });
    } else {
      await api.arsipkanCatatan(noteId);
      Swal.fire({
        icon: "success",
        title: "Diarsipkan!",
        text: "Catatan berhasil diarsipkan.",
        timer: 1500,
        showConfirmButton: false,
      });
    }
    jalankanAplikasi();
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Gagal",
      text: error.message,
    });
  } finally {
    sembunyikanLoading();
  }
});
