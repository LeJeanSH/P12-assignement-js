const folderName = "smartphones";
let products;
fetch(`data/${folderName}/products.json`)
  .then(res => res.json())
  .then(data => {
    console.log(data);
    products = data.products;
    createProductCard(data.products);
    // Ecrivez ici le code à exécuter pour afficher les produits dans la page HTML

    let boutons = document.querySelectorAll(".favorite-button")
    boutons.forEach(bouton => {
      bouton.addEventListener("click", () => {
        console.log("j'ai cliué")
        let articleParent = bouton.parentElement.parentElement
        console.log(articleParent)
        articleParent.classList.toggle("is-favorite")
      })
    })

    let categorieFilter = document.getElementById("sort-products")
    categorieFilter.addEventListener("change", () => {
      let products = trierParCategorie(data.products, categorieFilter.value)
      createProductCard(products)
    })

    let recherche = document.getElementById("search-products")
        recherche.addEventListener("input", () => {
            let produits = []
            products.forEach(elt => {
                if (elt.title.toLowerCase().includes(recherche.value.toLowerCase())) {
                    produits.push(elt)
                }
            })
            createProductCard(products)
        })

  });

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
  <button class="favorite-button" type="button" aria-label="Ajouter iPhone 5s aux favoris">
    <i class="fa-regular fa-heart" aria-hidden="true"></i>
    <i class="fa-solid fa-heart hidden" aria-hidden="true"></i>
  </button>
</div>

</article>`
    section.innerHTML += template
  });
}

function trierParCategorie(products, filtre) {
  if (filtre === "price-ascending") {
    return products.sort((a,b) => a.price - b.price)
  } else if (filtre === "price-descending") {
    return products.sort((a,b) => b.price - a.price)
  } else if (filtre === "rating-ascending") {
    return products.sort((a,b) => a.rating - b.rating)
  } else if (filtre === "rating-descending") {
    return products.sort((b,a) => b.rating - a.rating)
  } else if (filtre === "alphabetical") {
    return products.sort((a,b) => a.title - b.title)
  } else {
    return products
  }
}