class LoadingIndicator extends HTMLElement {
  constructor() {
    super();
    this._style = document.createElement("style");
  }

  connectedCallback() {
    this.render();
  }

  updateStyle() {
    this._style.textContent = `
      .indikator-loading {
        position: fixed;
        top: 50%;
        left: 50%;
        width: 80px;
        height: 80px;
        display: none;
        justify-content: center;
        align-items: center;
        transform: translate(-50%, -50%);
        z-index: 9999;
      }

      .indikator-loading.tampil {
        display: flex;
      }

      .spinner-luar {
        position: absolute;
        width: 80px;
        height: 80px;
        border: 6px solid transparent;
        border-top-color: #ff5722;
        border-radius: 50%;
        animation: putar-luar 1.2s linear infinite;
        box-shadow: 0 0 15px rgba(255, 87, 34, 0.4);
      }

      .spinner-dalam {
        position: absolute;
        width: 50px;
        height: 50px;
        border: 6px solid transparent;
        border-bottom-color: #ff9800;
        border-radius: 50%;
        animation: putar-dalam 1s linear infinite reverse;
        box-shadow: 0 0 10px rgba(255, 152, 0, 0.4);
      }

      @keyframes putar-luar {
        0% {
          transform: rotate(0deg);
        }
        100% {
          transform: rotate(360deg);
        }
      }

      @keyframes putar-dalam {
        0% {
          transform: rotate(0deg);
        }
        100% {
          transform: rotate(360deg);
        }
      }
    `;
  }

  render() {
    this.updateStyle();
    this.innerHTML = `
      ${this._style.outerHTML}
      <div class="indikator-loading">
        <div class="spinner-luar"></div>
        <div class="spinner-dalam"></div>
      </div>
    `;
  }

  show() {
    this.querySelector(".indikator-loading").classList.add("tampil");
  }

  hide() {
    this.querySelector(".indikator-loading").classList.remove("tampil");
  }
}

customElements.define("loading-indicator", LoadingIndicator);
