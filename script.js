document
  .getElementById("whatsappForm")
  .addEventListener("submit", function (e) {
    e.preventDefault();

    var nome = document.getElementById("nome").value;
    var telefone = document.getElementById("telefone").value;
    var mensagem = document.getElementById("mensagem").value;

    var texto =
      "Olá, vim pelo site. Me chamo " +
      nome +
      ". Telefone: " +
      telefone +
      ". Mensagem: " +
      mensagem;
    var textoCodificado = encodeURIComponent(texto);
    var numeroWhatsApp = "5541999999999"; // Substitua pelo número real da empresa

    window.open(
      "https://wa.me/" + numeroWhatsApp + "?text=" + textoCodificado,
      "_blank"
    );
  });

document.getElementById("telefone").addEventListener("input", function (e) {
  var x = e.target.value
    .replace(/\D/g, "")
    .match(/(\d{0,2})(\d{0,5})(\d{0,4})/);
  e.target.value = !x[2] ? x[1] : "(" + x[1] + ") " + x[2] + (x[3] ? "-" + x[3] : "");
});