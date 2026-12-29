let tomanage = [
    { nom: "Chaussures", prix: 3000 },
    { nom: "Sac", prix: 2000 }
]

const expense = document.querySelector("#depense")
const prix = document.querySelector("#calculer")
const buttonAdd = document.querySelector("#ajouter")
const buttonDelete = document.querySelector("#supprimer")
const list = document.querySelector("#list-expenses")
const affichageTotal = document.querySelector("#montant-total")

function afficherdepnse() {
    let stocker = ""
    let total = 0

    tomanage.forEach(function(unedepense) {
        stocker = stocker + '<div class="expense-item"><span>' + unedepense.nom + '</span><strong>' + unedepense.prix + ' FCFA</strong></div>'
        total = total + unedepense.prix
    })
    
    list.innerHTML = stocker
    affichageTotal.textContent = total + " FCFA"
}

buttonAdd.addEventListener("click", function() {
    let ajd = expense.value
    let ajp = Number(prix.value)

    if (ajd !== "" && ajp > 0) {
        tomanage.push({ nom: ajd, prix: ajp })
        expense.value = ""
        prix.value = ""
        afficherdepnse()
    }
})

buttonDelete.addEventListener("click", function() {
    let supd = expense.value

    if (supd !== "") {
        tomanage = tomanage.filter(function(unedepense) {
            return unedepense.nom.toLowerCase() !== supd.toLowerCase()
        })
        expense.value = ""
        afficherdepnse()
    }
})

afficherdepnse()
