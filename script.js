/* =====================================================
   RARA SAMBA STORE - MODERN JAVASCRIPT
   Author-ready | Clean | Scalable
===================================================== */

document.querySelectorAll(".produk-card").forEach(card => {
  card.addEventListener("click", e => {
    if (e.target.classList.contains("size-btn")) return;
    
    const product = card.querySelector("h3").innerText;
    const price = card.querySelector(".price").innerText;
    showSizeModal(product, price, ["38","39","40","41","42","43","44"], "62 857-5677-7292");
  });
});

function showSizeModal(product, price, sizes, phone) {
  let selectedSize = null;

  const modal = document.createElement("div");
  modal.className = "size-modal";

  modal.innerHTML = `
    <div class="modal-box">
      <span class="modal-close">×</span>

      <h3>${product}</h3>
      <p class="modal-price">${price}</p>

      <div class="size-grid">
        ${sizes.map(size => `<button class="size-btn">${size}</button>`).join("")}
      </div>

      <button class="btn-confirm" disabled>
        Beli via WhatsApp
      </button>
    </div>
  `;

  document.body.appendChild(modal);

  // Close modal
  modal.querySelector(".modal-close").onclick = () => modal.remove();

  // Size selection
  modal.querySelectorAll(".size-btn").forEach(btn => {
    btn.onclick = () => {
      modal.querySelectorAll(".size-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      selectedSize = btn.innerText;

      modal.querySelector(".btn-confirm").disabled = false;
    };
  });

  // Confirm buy
  modal.querySelector(".btn-confirm").onclick = () => {
    if (!selectedSize) return;

    const message = encodeURIComponent(
      `Halo RARA SAMBA STORE 👟\n\nSaya ingin membeli:\n• Produk: ${product}\n• Harga: ${price}\n• Ukuran: ${selectedSize}\n\nMohon info ketersediaan stok.`
    );

    window.open(`https://wa.me/${phone}?text=${message}`, "_blank");
    modal.remove();
  };
}


/* ================= SMOOTH SCROLL ================= */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", e => {
      const target = document.querySelector(anchor.getAttribute("href"));
      if (!target) return;

      e.preventDefault();
      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    });
  });
}

/* ================= BUY BUTTON (WHATSAPP) ================= */
function initBuyButtons() {
  const buttons = document.querySelectorAll(".btn-buy");
  const phone = "62 857-5677-7292";

  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".produk-card");
      const product = card.querySelector("h3")?.innerText || "Produk Samba";
      const price = card.querySelector(".price")?.innerText || "";

      const message = encodeURIComponent(
        `Halo RARA SAMBA STORE 👟\n\nSaya ingin membeli:\n• ${product}\n• Harga: ${price}\n\nApakah stok masih tersedia?`
      );

      window.open(`https://wa.me/${phone}?text=${message}`, "_blank");
    });
  });
}

/* ================= TRACKING ================= */
function initTracking() {
  const btn = document.querySelector(".tracking-btn");
  if (!btn) return;

  btn.addEventListener("click", () => {
    const resi = document.getElementById("resiInput").value.trim();
    const kurir = document.getElementById("courierSelect").value;

    if (!resi) {
      showToast("Nomor resi belum diisi 📦");
      return;
    }

    const urls = {
      jne: `https://jne.co.id/id/tracking/trace/${resi}`,
      "j&t": `https://jet.co.id/track?awb=${resi}`,
      sicepat: `https://www.sicepat.com/checkAwb?waybill=${resi}`,
      anteraja: `https://anteraja.id/tracking?resi=${resi}`,
      pos: `https://www.posindonesia.co.id/id/tracking?resi=${resi}`
    };

    window.open(urls[kurir], "_blank");
  });
}

/* ================= NAVBAR ACTIVE ================= */
function initActiveNavbar() {
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll(".menu a");

  window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      if (scrollY >= sectionTop) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach(link => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active");
      }
    });
  });
}

/* ================= TOAST MESSAGE ================= */
function showToast(message) {
  const toast = document.createElement("div");
  toast.innerText = message;
  toast.style.cssText = `
    position: fixed;
    bottom: 30px;
    left: 50%;
    transform: translateX(-50%);
    background: #111;
    color: #fff;
    padding: 12px 20px;
    border-radius: 30px;
    font-size: 14px;
    opacity: 0;
    transition: all .4s ease;
    z-index: 9999;
  `;

  document.body.appendChild(toast);

  requestAnimationFrame(() => toast.style.opacity = "1");

  setTimeout(() => {
    toast.style.opacity = "0";
    setTimeout(() => toast.remove(), 400);
  }, 2500);
}
