// Quand la page est chargée
document.addEventListener("DOMContentLoaded", () => {
    console.log("Bienvenue sur Délices en Bouchées 🍴");

    // Exemple : bouton pour découvrir les spécialités
    const btn = document.getElementById("btnSpecialites");
    if (btn) {
        btn.addEventListener("click", () => {
            alert("Voici nos délicieuses spécialités 😋 !");
        });
    }
});
document.addEventListener("DOMContentLoaded", () => {
    console.log("Bienvenue sur Les Mets de Warices 🍴");

    const btn = document.getElementById("btnSpecialites");
    const specialitesDiv = document.getElementById("specialites");

    if (btn && specialitesDiv) {
        btn.addEventListener("click", () => {
            specialitesDiv.innerHTML = `
                🥟 Rissole <br>
                🍕 Pizza <br>
                🥟 Pastel <br>
                🥪 Croque-monsieur <br>
                🧁 Cupcake <br>
                🌯 Roulés de wraps <br>
                🍤 Nem <br>
                🌮 Tacos <br>
                🥞 Crêpes sucrées / salées <br>
                🍤 Bouchées de crevettes
            `;
            specialitesDiv.classList.add("visible");
        });
    }
});
document.addEventListener("DOMContentLoaded", () => {
    const btn = document.getElementById("btnSpecialites");
    const container = document.getElementById("specialites");

    // Nos spécialités avec leurs pages
    const produits = [
        { nom: "Rissole", page: "produits/rissole.html" },
        { nom: "Pizzas", page: "produits/pizza.html" },
        { nom: "Pastel", page: "produits/pastel.html" },
        { nom: "Croque Monsieur", page: "produits/croque.html" },
        { nom: "Cup Cake", page: "produits/cupcake.html" },
        { nom: "Roulés de Wraps", page: "produits/wraps.html" },
        { nom: "Nem", page: "produits/nem.html" },
        { nom: "Tacos", page: "produits/tacos.html" },
        { nom: "Crêpes sucrées & salées", page: "produits/crepes.html" },
        { nom: "Bouchées de crevettes", page: "produits/crevettes.html" }
    ];

    btn.addEventListener("click", () => {
        container.innerHTML = ""; // vide avant d'afficher

        produits.forEach(produit => {
            const link = document.createElement("a");
            link.href = produit.page;
            link.textContent = produit.nom;
            link.style.display = "block"; // chaque produit sur une ligne
            link.style.margin = "5px 0";
            container.appendChild(link);
        });
    });
});
document.addEventListener("DOMContentLoaded", () => {
    const btn = document.getElementById("btnSpecialites");
    const container = document.getElementById("specialites");

    const produits = [
        { nom: "Rissole", page: "produits/rissole.html" },
        { nom: "Pizzas", page: "produits/pizza.html" },
        { nom: "Pastel", page: "produits/pastel.html" },
        { nom: "Croque Monsieur", page: "produits/croque.html" },
        { nom: "Cup Cake", page: "produits/cupcake.html" },
        { nom: "Roulés de Wraps", page: "produits/wraps.html" },
        { nom: "Nem", page: "produits/nem.html" },
        { nom: "Tacos", page: "produits/tacos.html" },
        { nom: "Crêpes sucrées & salées", page: "produits/crepes.html" },
        { nom: "Bouchées de crevettes", page: "produits/crevettes.html" }
    ];

    btn.addEventListener("click", () => {
        container.innerHTML = ""; // vider avant d'afficher

        produits.forEach(produit => {
            const link = document.createElement("a");
            link.href = produit.page;
            link.textContent = produit.nom;
            link.style.display = "block";
            link.style.margin = "5px 0";
            container.appendChild(link);
        });
    });
});

