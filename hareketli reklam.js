document.addEventListener("DOMContentLoaded", function () {
  const diller = [
    "ARAPÇA • İNGİLİZCE • ALMANCA",
    "FRANSIZCA • FARSÇA • RUSÇA",
    "İSPANYOLCA • BULGARCA • ROMENCE",
    "AZERBAYCANCA • ÖZBEKÇE • KAZAKÇA",
    "TÜRKMENCE • GÜRCÜCE • UKRAYNACA",
    "VE DAHA FAZLA DİL..."
  ];

  const alan = document.getElementById("ozde-diller");
  if (!alan) return;

  let sira = 0;

  function degistir() {
    alan.style.opacity = "0";
    setTimeout(function () {
      alan.textContent = diller[sira];
      alan.style.opacity = "1";
      sira = (sira + 1) % diller.length;
    }, 400);
  }

  degistir();
  setInterval(degistir, 2600);
});
