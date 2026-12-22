document.addEventListener("DOMContentLoaded", function () {
  const belge = document.getElementById("ozde-belge");
  const dil = document.getElementById("ozde-dil");
  const amac = document.getElementById("ozde-amac");
  const buton = document.getElementById("ozde-gonder");

  if (!belge || !dil || !amac || !buton) return;

  buton.addEventListener("click", function () {
    const mesaj =
      "Merhaba Özde Tercüme, tercüme ihtiyacım hakkında bilgi almak istiyorum.\n" +
      "Belge: " + belge.value + "\n" +
      "Dil: " + dil.value + "\n" +
      "Kullanım amacı: " + amac.value;

    window.open(
      "https://wa.me/905307759877?text=" + encodeURIComponent(mesaj),
      "_blank"
    );
  });
});
