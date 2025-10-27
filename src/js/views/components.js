export function goToPage(page) {
  const semuaHalaman = document.querySelectorAll(".wadah-konten");
  semuaHalaman.forEach((h) => h.classList.remove("aktif"));

  const halamanAktif = document.getElementById(`halaman-${page}`);
  if (halamanAktif) {
    halamanAktif.classList.add("aktif");
  }
}

export class AppBar extends HTMLElement {
  constructor() {
    super();
    this._style = document.createElement("style");
  }

  connectedCallback() {
    this.render();
    this.addEventListeners();
  }

  updateStyle() {
    this._style.textContent = `
      header {
        background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
        position: sticky;
        top: 0;
        z-index: 1000;
        backdrop-filter: blur(10px);
      }

      nav {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0 2rem;
        max-width: 1400px;
        margin: 0 auto;
      }

      .nama-website {
        display: flex;
        align-items: center;
        gap: 15px;
        padding: 1.2rem 0;
      }

      nav h1 {
        font-family: "Poller One", cursive;
        font-size: 2.2em;
        background: linear-gradient(135deg, #ff5722, #ff9800);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
        transform: skew(-8deg);
        cursor: pointer;
        transition: all 0.3s ease;
      }

      nav h1:hover {
        transform: skew(-8deg) scale(1.08) translateY(-2px);
        filter: drop-shadow(0 4px 8px rgba(255, 87, 34, 0.3));
      }

      .slogan-website {
        display: none;
        font-size: 0.75rem;
        color: #666;
        font-weight: 500;
        text-transform: uppercase;
        letter-spacing: 1px;
      }

      .menu-utama {
        display: flex;
        align-items: center;
        gap: 1rem;  
      }

      .menu-navigasi {
        display: flex;
        gap: 1rem;
        list-style: none;
      }

      .menu-navigasi li a {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 0.7rem 1.3rem;
        text-decoration: none;
        color: #333;
        font-weight: 600;
        font-size: 0.95rem;
        border-radius: 5px;
        transition: all 0.3s ease;
        position: relative;
        overflow: hidden;
        cursor: pointer;
      }

      .menu-navigasi li a::before {
        content: "";
        position: absolute;
        top: 0;
        left: -100%;
        width: 100%;
        height: 100%;
        background: linear-gradient(135deg, #ff5722, #ff9800);
        transition: left 0.3s ease;
        z-index: -1;
        border-radius: 5px;
      }

      .menu-navigasi li a:hover::before {
        left: 0;
      }

      .menu-navigasi li a:hover {
        color: white;
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(255, 87, 34, 0.3);
      }

      .menu-navigasi li a.aktif::before {
        left: 0;
      }

      .menu-navigasi li a.aktif {
        color: white;
      }

      .menu-navigasi li a i {
        font-size: 1.1rem;
        transition: transform 0.3s ease;
      }

      .menu-navigasi li a:hover i {
        transform: scale(1.15) rotate(5deg);
      }

      .jenis-website {
        background: linear-gradient(135deg, #ff5722, #ff9800);
        padding: 1.2rem 2rem;
        color: white;
        font-weight: 700;
        font-size: 1rem;
        letter-spacing: 0.5px;
        border-radius: 0;
        box-shadow: -4px 0 15px rgba(255, 87, 34, 0.2);
        position: relative;
        overflow: hidden;
      }

      .jenis-website::before {
        content: "";
        position: absolute;
        top: -50%;
        right: -50%;
        width: 200%;
        height: 200%;
        background: rgba(255, 255, 255, 0.1);
        transform: rotate(45deg);
        transition: all 0.5s ease;
      }

      .jenis-website:hover::before {
        right: -60%;
      }

      @media (max-width: 768px) {
        nav {
          flex-direction: column;
          padding: 0;
        }

        .nama-website {
          width: 100%;
          padding: 1rem 1.5rem;
          justify-content: center;
        }

        nav h1 {
          font-size: 1.8em;
        }

        .menu-utama {
          width: 100%;
          flex-direction: column;
          gap: 0;
        }

        .menu-navigasi {
          width: 100%;
          flex-direction: column;
          gap: 12px;
          padding: 0.5rem 1rem;
        }

        .menu-navigasi li {
          width: 100%;
        }

        .menu-navigasi li a {
          width: 100%;
          justify-content: center;
          padding: 1rem;
          border-radius: 8px;
        }

        .jenis-website {
          width: 100%;
          text-align: center;
          border-radius: 0;
          padding: 1rem;
        }
      }

      @media (min-width: 769px) {
        .slogan-website {
          display: block;
        }
      }
    `;
  }

  render() {
    this.updateStyle();
    this.innerHTML = `
      ${this._style.outerHTML}
      <header>
        <nav>
          <div class="nama-website">
            <h1>Noto</h1>
            <span class="slogan-website">Your Digital Notebook</span>
          </div>
          <div class="menu-utama">
            <ul class="menu-navigasi">
              <li>
                <a href="#" data-halaman="tambah">
                  <i class="fa-solid fa-plus"></i>
                  <span>Tambah Notes</span>
                </a>
              </li>
              <li>
                <a href="#" data-halaman="daftar" class="aktif">
                  <i class="fa-solid fa-note-sticky"></i>
                  <span>List Notes</span>
                </a>
              </li>
              <li>
                <a href="#" data-halaman="arsip">
                  <i class="fa-solid fa-box-archive"></i>
                  <span>Arsip</span>
                </a>
              </li>
            </ul>
            <div class="jenis-website">Notes App</div>
          </div>
        </nav>
      </header>
    `;
  }

  addEventListeners() {
    const navButtons = this.querySelectorAll("[data-halaman]");
    navButtons.forEach((button) => {
      button.addEventListener("click", (e) => {
        e.preventDefault();
        const page = button.getAttribute("data-halaman");

        if (page === "tambah") {
          goToPage(page);
        } else {
          goToPage("daftar");
        }

        document.dispatchEvent(
          new CustomEvent("change-view", { detail: { view: page } }),
        );

        navButtons.forEach((t) => t.classList.remove("aktif"));
        button.classList.add("aktif");
      });
    });
  }
}

export class ItemCatatan extends HTMLElement {
  constructor() {
    super();
    this._catatan = {
      id: "",
      judul: "",
      isi: "",
      tanggal: "",
      diarsipkan: false,
    };
    this._style = document.createElement("style");
  }

  static get observedAttributes() {
    return ["id", "judul", "isi", "tanggal", "diarsipkan"];
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback(name, oldValue, newValue) {
    this._catatan[name] = newValue;
    this.render();
  }

  formatTanggal(date) {
    const options = { year: "numeric", month: "long", day: "numeric" };
    return new Date(date).toLocaleDateString("id-ID", options);
  }

  updateStyle() {
    this._style.textContent = `
      .kotak-catatan {
        background: white;
        border-radius: 10px;
        padding: 1.5rem;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
        transition: all 0.3s ease;
        display: flex;
        flex-direction: column;
        width: 100%;
        box-sizing: border-box;
        justify-content: space-between;
      }

      .kotak-catatan:hover {
        transform: translateY(-5px);
        box-shadow: 0 8px 25px rgba(255, 87, 34, 0.15);
      }

      .bagian-atas-catatan {
        border-bottom: 2px solid #f0f0f0;
        padding-bottom: 1rem;
        margin-bottom: 1rem;
      }

      .judul-catatan {
        font-size: 1.4rem;
        font-weight: 700;
        color: #333;
        margin-bottom: 0.5rem;
        line-height: 1.3;
        white-space: normal;
        overflow: visible;
        text-overflow: clip;
        word-wrap: break-word;
        word-break: break-word;
      }

      .tanggal-catatan {
        font-size: 0.85rem;
        color: #999;
        display: flex;
        align-items: center;
        gap: 0.5rem;
        flex-wrap: wrap;
      }

      .tanggal-catatan i {
        color: #ff5722;
      }

      .isi-catatan {
        color: #555;
        line-height: 1.6;
        font-size: 0.95rem;
        flex-grow: 1;
        overflow: visible;
        text-overflow: clip;
        display: block;
        white-space: pre-wrap;
        word-wrap: break-word;
        word-break: break-word;
      }

      .catatan-footer {
        display: flex;
        gap: 0.5rem;
        margin-top: 1rem;
        padding-top: 1rem;
        border-top: 1px solid #f0f0f0;
      }

      .tombol-aksi {
        background-color: transparent;
        border: 2px solid;
        border-radius: 5px;
        padding: 0.5rem 1rem;
        cursor: pointer;
        font-weight: 600;
        transition: all 0.2s ease;
      }

      .tombol-hapus {
        border-color: #d32f2f;
        color: #d32f2f;
      }
      .tombol-hapus:hover {
        background-color: #d32f2f;
        color: white;
      }

      .tombol-arsip {
        border-color: #ff9800;
        color: #ff9800;
      }
      .tombol-arsip:hover {
        background-color: #ff9800;
        color: white;
      }

      @media (max-width: 768px) {
        .kotak-catatan {
          padding: 1.2rem;
          border-radius: 8px;
        }

        .judul-catatan {
          font-size: 1.2rem;
        }

        .tanggal-catatan {
          font-size: 0.8rem;
        }

        .isi-catatan {
          font-size: 0.9rem;
          line-height: 1.5;
        }
      }

      @media (max-width: 480px) {
        .kotak-catatan {
          padding: 1rem;
        }

        .judul-catatan {
          font-size: 1.1rem;
        }

        .isi-catatan {
          font-size: 0.85rem;
        }
      }
    `;
  }

  render() {
    this.updateStyle();
    this.innerHTML = `
      ${this._style.outerHTML}
      <div class="kotak-catatan">
        <div>
            <div class="bagian-atas-catatan">
              <h3 class="judul-catatan">${this._catatan.judul}</h3>
              <div class="tanggal-catatan">
                <i class="fa-regular fa-calendar"></i>
                <span>${this.formatTanggal(this._catatan.tanggal)}</span>
              </div>
            </div>
            <div class="isi-catatan">${this._catatan.isi}</div>
        </div>
        <div class="catatan-footer">
            <button class="tombol-aksi tombol-hapus">
                <i class="fa-solid fa-trash"></i> Hapus
            </button>
            <button class="tombol-aksi tombol-arsip">
                ${this._catatan.diarsipkan === "true" ? `<i class="fa-solid fa-arrow-up-from-bracket"></i> Pindahkan` : `<i class="fa-solid fa-box-archive"></i> Arsipkan`}
            </button>
        </div>
      </div>
    `;

    this.querySelector(".tombol-hapus").addEventListener("click", () => {
      this.dispatchEvent(
        new CustomEvent("note-deleted", {
          detail: { noteId: this._catatan.id },
          bubbles: true,
        }),
      );
    });

    this.querySelector(".tombol-arsip").addEventListener("click", () => {
      this.dispatchEvent(
        new CustomEvent("note-archived-toggled", {
          detail: {
            noteId: this._catatan.id,
            isArchived: this._catatan.diarsipkan === "true",
          },
          bubbles: true,
        }),
      );
    });
  }
}

export class FormCatatan extends HTMLElement {
  constructor() {
    super();
    this.onNoteSubmit = (title, body) => {};
    this._style = document.createElement("style");
    this._judulHalaman = "Tambah Catatan Baru";
  }

  static get observedAttributes() {
    return ["judul-halaman"];
  }

  connectedCallback() {
    this._judulHalaman =
      this.getAttribute("judul-halaman") || this._judulHalaman;
    this.render();
    this.addEventListeners();
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (name === "judul-halaman" && oldValue !== newValue) {
      this._judulHalaman = newValue;
      this.render();
      this.addEventListeners();
    }
  }

  updateStyle() {
    this._style.textContent = `
      .wadah-form {
        background: white;
        border-radius: 10px;
        padding: 2rem;
        box-shadow: 0 8px 30px rgba(0, 0, 0, 0.08);
        max-width: 800px;
        margin: 0 auto;
      }

      .judul-form {
        font-size: 2rem;
        color: #333;
        margin-bottom: 1.5rem;
        background: linear-gradient(135deg, #ff5722, #ff9800);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
      }

      .grup-input {
        margin-bottom: 1.5rem;
      }

      .label-input {
        display: block;
        font-weight: 600;
        color: #333;
        margin-bottom: 0.5rem;
        font-size: 1rem;
      }

      .input-teks, .input-area {
        width: 100%;
        padding: 0.9rem;
        border: 2px solid #e0e0e0;
        border-radius: 8px;
        font-family: 'Poppins', sans-serif;
        font-size: 1rem;
        transition: all 0.3s ease;
      }

      .input-teks:focus, .input-area:focus {
        outline: none;
        border-color: #ff5722;
        box-shadow: 0 0 0 3px rgba(255, 87, 34, 0.1);
      }

      .input-area {
        resize: vertical;
        min-height: 150px;
      }

      .pesan-validasi {
        display: none;
        color: #d32f2f;
        font-size: 0.85rem;
        margin-top: 0.5rem;
      }

      .pesan-validasi.tampil {
        display: block;
      }

      .input-teks.error, .input-area.error {
        border-color: #d32f2f;
      }

      .penghitung-karakter {
        text-align: right;
        font-size: 0.85rem;
        color: #666;
        margin-top: 0.5rem;
      }

      .penghitung-karakter.limit {
        color: #d32f2f;
        font-weight: 600;
      }

      .tombol-submit {
        background: linear-gradient(135deg, #ff5722, #ff9800);
        color: white;
        border: none;
        padding: 1rem 2.5rem;
        font-size: 1rem;
        font-weight: 600;
        border-radius: 8px;
        cursor: pointer;
        transition: all 0.3s ease;
        width: 100%;
        margin-top: 1rem;
      }

      .tombol-submit:hover {
        transform: translateY(-2px);
        box-shadow: 0 6px 20px rgba(255, 87, 34, 0.3);
      }

      .tombol-submit:active {
        transform: translateY(0);
      }

      .tombol-submit:disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }

      @media (max-width: 768px) {
        .wadah-form {
          padding: 1.5rem;
        }

        .judul-form {
          font-size: 1.5rem;
        }
      }
    `;
  }

  render() {
    this.updateStyle();
    this.innerHTML = `
      ${this._style.outerHTML}
      <div class="wadah-form">
        <h2 class="judul-form">${this._judulHalaman}</h2>
        <form id="form-tambah-catatan">
          <div class="grup-input">
            <label class="label-input" for="input-judul">Judul Catatan</label>
            <input
              type="text"
              id="input-judul"
              class="input-teks"
              placeholder="Masukkan judul catatan..."
              maxlength="50"
              required
            />
            <div class="pesan-validasi" id="validasi-judul-kosong">
              Judul catatan tidak boleh kosong.
            </div>
            <div class="pesan-validasi" id="validasi-judul-minimal">
              Judul harus terdiri dari minimal 5 karakter.
            </div>
            <div class="penghitung-karakter" id="hitung-judul">0/50</div>
          </div>

          <div class="grup-input">
            <label class="label-input" for="input-isi">Isi Catatan</label>
            <textarea
              id="input-isi"
              class="input-area"
              placeholder="Tuliskan isi catatan Anda di sini..."
              required
            ></textarea>
            <div class="pesan-validasi" id="validasi-isi-kosong">
              Isi catatan tidak boleh kosong.
            </div>
            <div class="pesan-validasi" id="validasi-isi-minimal">
              Isi catatan harus terdiri dari minimal 10 karakter.
            </div>
          </div>

          <button type="submit" class="tombol-submit">
            <i class="fa-solid fa-plus"></i> Tambah Catatan
          </button>
        </form>
      </div>
    `;
  }

  addEventListeners() {
    const form = this.querySelector("#form-tambah-catatan");
    const inputJudul = this.querySelector("#input-judul");
    const inputIsi = this.querySelector("#input-isi");
    const hitungJudul = this.querySelector("#hitung-judul");

    const validasiJudulKosong = this.querySelector("#validasi-judul-kosong");
    const validasiJudulMinimal = this.querySelector("#validasi-judul-minimal");
    const validasiIsiKosong = this.querySelector("#validasi-isi-kosong");
    const validasiIsiMinimal = this.querySelector("#validasi-isi-minimal");

    const MIN_TITLE_LENGTH = 5;
    const MIN_BODY_LENGTH = 10;

    const validateInput = (
      inputElement,
      minLength,
      validationEmptyElement,
      validationMinLengthElement,
    ) => {
      const value = inputElement.value.trim();
      let isError = false;

      validationEmptyElement.classList.remove("tampil");
      validationMinLengthElement.classList.remove("tampil");

      if (value === "") {
        inputElement.classList.add("error");
        validationEmptyElement.classList.add("tampil");
        isError = true;
      } else if (value.length < minLength) {
        inputElement.classList.add("error");
        validationMinLengthElement.classList.add("tampil");
        isError = true;
      } else {
        inputElement.classList.remove("error");
      }

      return isError;
    };

    inputJudul.addEventListener("input", () => {
      const max = 50;
      const length = inputJudul.value.length;
      hitungJudul.textContent = `${length}/${max}`;

      if (length >= max - 10) {
        hitungJudul.classList.add("limit");
      } else {
        hitungJudul.classList.remove("limit");
      }

      validateInput(
        inputJudul,
        MIN_TITLE_LENGTH,
        validasiJudulKosong,
        validasiJudulMinimal,
      );
    });

    inputIsi.addEventListener("input", () => {
      validateInput(
        inputIsi,
        MIN_BODY_LENGTH,
        validasiIsiKosong,
        validasiIsiMinimal,
      );
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const isTitleError = validateInput(
        inputJudul,
        MIN_TITLE_LENGTH,
        validasiJudulKosong,
        validasiJudulMinimal,
      );
      const isBodyError = validateInput(
        inputIsi,
        MIN_BODY_LENGTH,
        validasiIsiKosong,
        validasiIsiMinimal,
      );

      if (isTitleError || isBodyError) {
        return;
      }

      const title = inputJudul.value.trim();
      const body = inputIsi.value.trim();

      if (title && body) {
        this.onNoteSubmit(title, body);

        form.reset();
        hitungJudul.textContent = "0/50";

        inputJudul.classList.remove("error");
        inputIsi.classList.remove("error");

        const appBar = document.querySelector("app-bar");
        if (appBar) {
          const daftarButton = appBar.querySelector('[data-halaman="daftar"]');
          if (daftarButton) {
            daftarButton.click();
          }
        }
      }
    });
  }
}

export class AppFooter extends HTMLElement {
  constructor() {
    super();
    this._style = document.createElement("style");
  }

  connectedCallback() {
    this.render();
    this.addEventListeners();
  }

  updateStyle() {
    this._style.textContent = `
      footer {
        text-align: center;
        padding: 3rem 1rem 1rem;
        margin-top: 4rem;
        color: #6c757d;
        border-top: 1px solid #e0e0e0;
        background: #f8f9fa;
        font-size: 0.95rem;
      }

      .footer-content {
        max-width: 1400px;
        margin: 0 auto;
        display: flex;
        flex-direction: column;
        gap: 1rem;
      }

      .footer-navigasi {
        display: flex;
        justify-content: center;
        gap: 20px;
        list-style: none;
        padding: 0;
        margin-bottom: 1.5rem;
      }

      .footer-navigasi a {
        color: #6c757d;
        text-decoration: none;
        font-weight: 500;
        padding: 0.5rem;
        border-radius: 5px;
        transition: all 0.3s ease;
      }

      .footer-navigasi a:hover {
        color: #ff5722;
        background: rgba(255, 87, 34, 0.05);
      }

      .footer-brand {
        font-family: "Poller One", cursive;
        font-size: 1.5em;
        background: linear-gradient(135deg, #ff5722, #ff9800);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
        margin-bottom: 0.5rem;
        display: inline-block;
      }

      .footer-deskripsi {
        max-width: 600px;
        margin: 0.5rem auto 1rem;
        font-size: 0.9rem;
        color: #888;
      }

      .footer-copyright {
        padding-top: 1rem;
        border-top: 1px dashed #e9ecef;
        font-size: 0.85rem;
        color: #999;
      }

      @media (max-width: 600px) {
        .footer-navigasi {
          flex-direction: column;
          gap: 5px;
        }

        .footer-navigasi a {
          padding: 0.5rem 0;
        }
      }
    `;
  }

  render() {
    this.updateStyle();
    this.innerHTML = `
      ${this._style.outerHTML}
      <footer>
        <div class="footer-content">
          <span class="footer-brand">Noto</span>
          <p class="footer-deskripsi">
            Aplikasi catatan yang membantu Anda mengorganisir ide dan pemikiran dengan mudah dan elegan.
          </p>
          
          <ul class="footer-navigasi">
            <li><a href="#" data-halaman="tambah">Tambah Baru</a></li>
            <li><a href="#" data-halaman="daftar">Catatan Saya</a></li>
            <li><a href="#" data-halaman="arsip">Arsip Saya</a></li>
          </ul>

          <div class="footer-copyright">
            &copy; ${new Date().getFullYear()} Noto. Semua hak cipta dilindungi.
          </div>
        </div>
      </footer>
    `;
  }

  addEventListeners() {
    const navLinks = this.querySelectorAll(".footer-navigasi a");
    navLinks.forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        const page = link.getAttribute("data-halaman");

        if (page === "tambah") {
          goToPage(page);
        } else {
          goToPage("daftar");
        }

        document.dispatchEvent(
          new CustomEvent("change-view", { detail: { view: page } }),
        );

        const appBar = document.querySelector("app-bar");
        if (appBar) {
          const appBarButtons = appBar.querySelectorAll("[data-halaman]");
          appBarButtons.forEach((btn) => {
            btn.classList.remove("aktif");
            if (btn.getAttribute("data-halaman") === page) {
              btn.classList.add("aktif");
            }
          });
        }
      });
    });
  }
}
