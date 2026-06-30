// ===============================
// FAMILLE MOKILI BANGALA
// Gestion des paiements
// ===============================

let numero = 1;

function ajouter() {

    let nom = document.getElementById("nom").value.trim();
    let mois = document.getElementById("mois").value;
    let total = parseFloat(document.getElementById("montantTotal").value);
    let paye = parseFloat(document.getElementById("montantPaye").value);
    let devise = document.getElementById("devise").value;

    // Vérification des champs
    if (nom === "") {
        alert("Veuillez saisir le nom du membre.");
        return;
    }

    if (isNaN(total) || total <= 0) {
        alert("Veuillez saisir un montant total valide.");
        return;
    }

    if (isNaN(paye) || paye < 0) {
        alert("Veuillez saisir un montant payé valide.");
        return;
    }

    if (paye > total) {
        alert("Le montant payé ne peut pas dépasser le montant total.");
        return;
    }

    let reste = total - paye;

    let statut = "";

    if (reste == 0) {
        statut = "<span class='paye'>Payé</span>";
    } else {
        statut = "<span class='impaye'>Non payé</span>";
    }

    let table = document.getElementById("table")
        .getElementsByTagName("tbody")[0];

    let ligne = table.insertRow();

    ligne.insertCell(0).innerHTML = numero++;
    ligne.insertCell(1).innerHTML = nom;
    ligne.insertCell(2).innerHTML = mois;
    ligne.insertCell(3).innerHTML = total.toFixed(2) + " " + devise;
    ligne.insertCell(4).innerHTML = paye.toFixed(2) + " " + devise;
    ligne.insertCell(5).innerHTML = reste.toFixed(2) + " " + devise;
    ligne.insertCell(6).innerHTML = devise;
    ligne.insertCell(7).innerHTML = statut;

    let action = ligne.insertCell(8);

    action.innerHTML =
        "<button class='supprimer'>Supprimer</button>";

    action.querySelector("button").onclick = function () {

        if (confirm("Voulez-vous vraiment supprimer ce paiement ?")) {

            ligne.remove();

            renumeroter();

        }

    };

    // Réinitialisation du formulaire

    document.getElementById("nom").value = "";
    document.getElementById("montantTotal").value = "";
    document.getElementById("montantPaye").value = "";
    document.getElementById("nom").focus();

    alert("Paiement enregistré avec succès !");
}


// ==========================
// Rechercher un membre
// ==========================

function chercher() {

    let input = document.getElementById("recherche");

    let filtre = input.value.toUpperCase();

    let table = document.getElementById("table");

    let tr = table.getElementsByTagName("tr");

    for (let i = 1; i < tr.length; i++) {

        let td = tr[i].getElementsByTagName("td")[1];

        if (td) {

            let texte = td.textContent || td.innerText;

            if (texte.toUpperCase().indexOf(filtre) > -1) {

                tr[i].style.display = "";

            } else {

                tr[i].style.display = "none";

            }

        }

    }

}


// ==========================
// Renumérotation automatique
// ==========================

function renumeroter() {

    let tbody = document
        .getElementById("table")
        .getElementsByTagName("tbody")[0];

    let lignes = tbody.rows;

    numero = 1;

    for (let i = 0; i < lignes.length; i++) {

        lignes[i].cells[0].innerHTML = numero++;

    }

}