let favorites = [];
const folderName = "smartphones";
let products;
fetch(`data/${folderName}/products.json`)
  .then(res => res.json())
  .then(data => {
    console.log(data);
    products = data.products;
    createProductCard(data.products);
    // Ecrivez ici le code à exécuter pour afficher les produits dans la page HTML

    let categorieFilter = document.getElementById("sort-products")
    categorieFilter.addEventListener("change", () => {
      let products = trierParCategorie(data.products, categorieFilter.value)
      createProductCard(products)
    })

    let filtreFilter = document.querySelectorAll(".control-group.brand-filter input")
    filtreFilter.forEach(categorie => {
      categorie.addEventListener("change", () => {
        let products = trierParFiltre(data.products, categorie.value)
        createProductCard(products)
      })

    })
    let recherche = document.getElementById("search-products")
    recherche.addEventListener("input", () => {
      let produits = []
      products.forEach(elt => {
        if (elt.title.toLowerCase().includes(recherche.value.toLowerCase())) {
          produits.push(elt)
        }
      })
      createProductCard(produits)
    })

    jauge()

  })

// Rôle : Créer une carte pour chaque produit du tableau
// Paramètre : products, le tableau de produits
// Return : Non
function createProductCard(products) {
  let section = document.getElementById("productsContainer")
  section.innerHTML = ""
  products.forEach(product => {
    let template = `<article class="product-card">
  <a href="product.html?id=${product.id}" class="product-link">
            <div class="product-image">
              <img src="${product.thumbnail}" alt="${product.title}">

            </div>
            <div class="product-info">
              <p class="product-brand">${product.brand}</p>
              <h3>${product.title}</h3>
              <p class="product-description">${product.description}</p>
              <div class="product-meta flex align-center space-between">
                <span class="product-rating"><i class="fa-solid fa-star" aria-hidden="true"></i> ${product.rating}</span>
                <span class="product-stock">${product.stock} en stock</span>
              </div>
              <p class="product-price">${product.price} €</p>
            </div>
          </a>
  <div class="favorite-button-wrapper hidden">
  <button data-bambietta="${product.id}" class="favorite-button" type="button" aria-label="Ajouter iPhone 5s aux favoris">
    <i class="fa-regular fa-heart" aria-hidden="true"></i>
    <i class="fa-solid fa-heart hidden" aria-hidden="true"></i>
  </button>
</div>

</article>`
    section.innerHTML += template
    favori()
  });
}

// Rôle : Trier les produits selon le filtre sélectionné
// Paramètre : products, le tableau de produits et les filtres
// Return : Le tri des produits
function trierParCategorie(products, filtre) {
  if (filtre === "price-ascending") {
    return products.sort((a, b) => a.price - b.price)
  } else if (filtre === "price-descending") {
    return products.sort((a, b) => b.price - a.price)
  } else if (filtre === "rating-ascending") {
    return products.sort((a, b) => a.rating - b.rating)
  } else if (filtre === "rating-descending") {
    return products.sort((a, b) => b.rating - a.rating)
  } else if (filtre === "alphabetical") {
    return products.sort((a, b) => a.title - b.title)
  } else {
    return products
  }
}

// Rôle : Trier le tableau de produit en fonction du choix de l'utilisateur
// Paramètre : produits, le tableau de produit, et filtre la valeur du champs selectionné
// Retour : Le tableau filtré
function trierParFiltre(products, filtre) {
  if (filtre === "Samsung") {
    return products.filter(p => { return p.brand == "Samsung" })
  } else if (filtre === "Apple") {
    return products.filter(p => { return p.brand == "Apple" })
  } else if (filtre === "Oppo") {
    return products.filter(p => { return p.brand == "Oppo" })
  } else if (filtre === "Realme") {
    return products.filter(p => { return p.brand == "Realme" })
  } else if (filtre === "Vivo") {
    return products.filter(p => { return p.brand == "Vivo" })
  } else {
    return products
  }
}

// Rôle : Trier selon la jauge
// Paramètre : Non
// Return : Non
function jauge() {
  let prix = document.getElementById("max-price");
  prix.addEventListener("input", () => {
    let max = Number(prix.value);
    let produitFiltre = products.filter((p) => p.price <= max);
    createProductCard(produitFiltre)
  })
}

function favori() {
  let boutons = document.querySelectorAll(".favorite-button")
  boutons.forEach(bouton => {
    bouton.addEventListener("click", () => {
      
          let id = bouton.getAttribute("data-bambietta")
          console.log(id)
        // J'atoute l'id de l'article dans mon tableau favorites
        if(favorites.includes(id)){
          favorites.filter(e=> {return e.id !== id})
        }else{
          favorites.push(id)
        }
        
      
      let articleParent = bouton.parentElement.parentElement
      articleParent.classList.toggle("is-favorite")
    })
  })
}

