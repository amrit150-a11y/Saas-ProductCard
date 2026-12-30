const toggleInput = document.getElementById("billing-toggle");
const monthlyLabel = document.getElementById("label-monthly");
const yearlyLabel = document.getElementById("label-yearly");
const priceEls = document.querySelectorAll(".price");
const periodEls = document.querySelectorAll(".period");
const cards = document.querySelectorAll(".pricing-card");

const toast = document.getElementById("purchase-toast");
const toastDetails = document.getElementById("toast-details");
const toastClose = document.getElementById("toast-close");

let toastTimer = null;

function updateBilling() {
  const isYearly = toggleInput.checked;

  monthlyLabel.classList.toggle("active", !isYearly);
  yearlyLabel.classList.toggle("active", isYearly);

  priceEls.forEach((el) => {
    el.classList.add("is-swapping");
  });

  setTimeout(() => {
    priceEls.forEach((el) => {
      el.textContent = isYearly ? el.dataset.yearly : el.dataset.monthly;
      el.classList.remove("is-swapping");
    });

    periodEls.forEach((el) => {
      el.textContent = isYearly ? "/ year" : "/ month";
    });
  }, 160);
}

function showPurchaseToast(plan, cycle, price) {
  toastDetails.textContent = `${plan} Plan · ${cycle} (${price})`;
  toast.hidden = false;

  requestAnimationFrame(() => {
    toast.classList.add("show");
  });

  clearTimeout(toastTimer);
  toastTimer = setTimeout(hidePurchaseToast, 4000);
}

function hidePurchaseToast() {
  toast.classList.remove("show");
  clearTimeout(toastTimer);
  setTimeout(() => {
    if (!toast.classList.contains("show")) {
      toast.hidden = true;
    }
  }, 280);
}

toggleInput.addEventListener("change", updateBilling);
toastClose.addEventListener("click", hidePurchaseToast);

cards.forEach((card) => {
  const btn = card.querySelector(".cta-btn");
  btn.addEventListener("click", () => {
    const plan = card.dataset.plan;
    const cycle = toggleInput.checked ? "Yearly" : "Monthly";
    const price = card.querySelector(".price").textContent;

    card.classList.remove("purchased");
    void card.offsetWidth; // restart CSS animation
    card.classList.add("purchased");

    showPurchaseToast(plan, cycle, price);
  });
});