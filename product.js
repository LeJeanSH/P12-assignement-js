let params = new URLSearchParams(document.location.search)
let productId = params.get("id")
const folderName = "smartphones";
let products;
fetch(`data/${folderName}/products.json`)
  .then(res => res.json())
  .then(data => {
    // Ensuite : Une fois que j'ai mis ma data, je filtre pour ne garder que le produit que je souhaite afficher
function filtrer(data) {
    let section = document.querySelectorAll("article")
    data.products.forEach(product => {
        if(productId == product.id){
            let template = `<article class="product-layout" aria-labelledby="product-title">
      <section class="product-gallery" aria-label="Images du produit">
        <div class="product-main-image">
          <img src="${product.thumbnail}" alt="iPhone 5s, vue principale">
        </div>
        <div class="product-thumbnails" aria-label="Autres vues du produit">
          <img src="data/smartphones/media/iphone-5s/1.webp" alt="iPhone 5s, vue 1">
          <img src="data/smartphones/media/iphone-5s/2.webp" alt="iPhone 5s, vue 2">
          <img src="data/smartphones/media/iphone-5s/3.webp" alt="iPhone 5s, vue 3">
        </div>
      </section>

      <section class="product-summary">
        <p class="product-brand">Apple</p>
        <h1 id="product-title">iPhone 5s</h1>

        <div class="product-rating" aria-label="Note : 2,83 sur 5">
          <span class="rating-stars" aria-hidden="true">
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-regular fa-star"></i>
            <i class="fa-regular fa-star"></i>
          </span>
          <span>2,83 / 5</span>
        </div>

        <p class="product-price">199,99&nbsp;€</p>
        <p class="product-availability"><i class="fa-solid fa-circle-check" aria-hidden="true"></i> En stock — 25 disponibles</p>
        <p class="product-short-description">L’iPhone 5s est un smartphone classique, réputé pour son format compact et ses fonctionnalités avancées à sa sortie. Bien qu’il s’agisse d’un modèle ancien, il offre toujours une expérience utilisateur fiable.</p>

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
        <p class="product-reference">Référence produit : 121</p>
      </section>
    </article>`
    section.innerHTML += template
        }
    });
}
// On affiche le produit dans le document
	console.log(data)
    filtrer(data)

})