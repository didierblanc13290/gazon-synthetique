document.documentElement.classList.add('js');

document.addEventListener("DOMContentLoaded", () => {
  const cartDrawer = document.getElementById("cart-drawer");
  const cartTrigger = document.querySelector("[data-cart-trigger]");
  const cartClose = document.querySelector(".cart-drawer__close");
  const itemsContainer = document.querySelector("[data-cart-items]");
  const totalEl = document.querySelector("[data-cart-total]");
  const countEl = document.querySelector("[data-cart-count]");

  let cart = [];

  function formatPrice(amount) {
    const euros = amount;
    return euros.toLocaleString("fr-FR", { style: "currency", currency: "EUR" });
  }

  function openCart() {
    cartDrawer?.classList.add("is-open");
  }

  function closeCart() {
    cartDrawer?.classList.remove("is-open");
  }

  function renderCart() {
    if (!itemsContainer || !totalEl || !countEl) return;

    itemsContainer.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
      total += item.price;

      const row = document.createElement("div");
      row.className = "cart-item";
      row.innerHTML = `
        <div class="cart-item-header">
          <div class="cart-item-title">${item.title}</div>
          <button class="cart-item-remove" data-index="${index}">Retirer</button>
        </div>
        <div class="cart-item-meta">
          <span>${item.badge || "Produit"}</span>
          <span>${formatPrice(item.price)}</span>
        </div>
      `;
      itemsContainer.appendChild(row);
    });

    totalEl.textContent = formatPrice(total);
    countEl.textContent = String(cart.length);

    itemsContainer.querySelectorAll(".cart-item-remove").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-index"));
        cart.splice(idx, 1);
        renderCart();
      });
    });
  }

  document.querySelectorAll("[data-shopify-add-to-cart]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest("[data-product-id]");
      if (!card) return;

      const title = card.querySelector(".product-card__title")?.textContent?.trim() || "Produit Sud Gazon";
      const badge = card.querySelector(".product-card__badge")?.textContent?.trim() || "";
      const priceText = card.querySelector(".product-card__price")?.getAttribute("data-price") || "0";
      const price = Number(priceText) || 0;

      cart.push({ title, badge, price });
      renderCart();
      openCart();
    });
  });

  cartTrigger?.addEventListener("click", openCart);
  cartClose?.addEventListener("click", closeCart);

  // Fade-in on scroll (robust)
  if (!("IntersectionObserver" in window)) {
    document.querySelectorAll(".fade").forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  document.querySelectorAll(".fade").forEach((el) => observer.observe(el));
});
