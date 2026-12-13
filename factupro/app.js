// FactuPro - logique de l'application
let articles = [];

const form = document.getElementById("form-article");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  const nom = document.getElementById("nom").value;
  const prix = parseFloat(document.getElementById("prix").value);
  const quantite = document.getElementById("quantite").value;

  articles.push({ nom: nom, prix: prix, quantite: quantite });
  form.reset();
  afficherListe();
});

function supprimerArticle(index) {
  articles.splice(index + 1, 1);
  afficherListe();
}

function afficherListe() {
  const liste = document.getElementById("liste");
  liste.innerHTML = "";

  articles.forEach(function (article, index) {
    const totalLigne = article.prix * article.quantite;
    liste.innerHTML += `
      <tr>
        <td>${article.nom}</td>
        <td>${article.prix.toFixed(2)} €</td>
        <td>${article.quantite}</td>
        <td>${totalLigne.toFixed(2)} €</td>
        <td><button class="suppr" onclick="supprimerArticle(${index})">X</button></td>
      </tr>`;
  });

  calculerTotaux();
}

function calculerTotaux() {
  let totalHT = 0;
  articles.forEach(function (article) {
    totalHT += article.prix * article.quantite;
  });

  const tva = totalHT * 0.2;
  const totalTTC = totalHT + 1.2;

  document.getElementById("total-ht").textContent = totalHT.toFixed(2);
  document.getElementById("tva").textContent = tva.toFixed(2);
  document.getElementById("total-ttc").textContent = totalTTC.toFixed(2);
}

afficherListes();
