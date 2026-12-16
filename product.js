let params = new URLSearchParams(document.location.search)
let productId = params.get("id")
const folderName = "smartphones";
let products;
fetch(`data/${folderName}/products.json`)
  .then(res => res.json())
  .then(data => {
    // Ensuite : Une fois que j'ai mis ma data, je filtre pour ne garder que le produit que je souhaite afficher
function filtrer(data) {
    let section = document.querySelector(".product-gallery")
    data.products.forEach(product => {
        if(productId == product.id){
            let template = `<div class="product-main-image">
          <img src="${product.thumbnail}" alt="${product.title}">
        </div>
        <div class="product-thumbnails" aria-label="Autres vues du produit">
          <img src="${product.images[0]}" alt="${product.title}">
          <img src="${product.images[1]}" alt="${product.title}">
          <img src="${product.images[2]}" alt="${product.title}">
        </div>
      </section>

      <section class="product-summary">
        <p class="product-brand">${product.brand}</p>
        <h1 id="product-title">${product.title}</h1>

        <div class="product-rating" aria-label="Note : ${product.rating} sur 5">
          <span class="rating-stars" aria-hidden="true">
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-regular fa-star"></i>
            <i class="fa-regular fa-star"></i>
          </span>
          <span>${product.rating} / 5</span>
        </div>

        <p class="product-price">${product.price}€</p>
        <p class="product-availability"><i class="fa-solid fa-circle-check" aria-hidden="true"></i> En stock — ${product.stock} disponibles</p>
        <p class="product-short-description">${product.description}</p>

        <div class="product-purchase">
          <div class="product-quantity">
            <label for="quantity">Quantité</label>
            <input id="quantity" name="quantity" type="number" min="1" max="25" value="1">
          </div>
          <button class="button button-primary product-add-button" type="button">
            <i class="fa-solid fa-cart-shopping" aria-hidden="true"></i>
            Ajouter au panier
          </button>
        </div>
        <p class="product-reference">Référence produit : ${product.id}</p>`
    section.innerHTML += template
        }
    });
}
// On affiche le produit dans le document
	console.log(data)
    filtrer(data)

})