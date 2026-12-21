document.addEventListener("DOMContentLoaded", function () {
  const kampanya = document.getElementById("ozde-yilsonu-kampanya");

  if (!kampanya) return;

  const simdi = new Date();
  const baslangic = new Date(2026, 11, 21, 0, 0, 0);
  const bitis = new Date(2026, 11, 31, 23, 59, 59);

  if (simdi < baslangic || simdi > bitis) {
    kampanya.style.display = "none";
  }
});
