
const folderName = "smartphones";
let products;
fetch(`data/${folderName}/products.json`).then(res => res.json()).then(data => {
  console.log(data);
  products = data.products;
  afficheLesProduits(data.products)

  // je selectionne tout mes boutons favoris
  // sur chacun d'entre eux je pose un ecouteur
  // en cliquant, le bouton devient favori ou ne le devient plus

  let boutons = document.querySelectorAll(".favorite-button")
  boutons.forEach(bouton => {
    bouton.addEventListener("click", () => {
      let favori = bouton.parentElement.parentElement
      favori.classList.toggle("is-favorite")
    })
  })

  let categoriefilter = document.querySelectorAll(".control-group.brand-filter input")
  categoriefilter.forEach(categorie=>{
    categorie.addEventListener("change",()=> {
      
      let produits = afficheLesProduitsTriés(data.products, categorie.value)
      afficheLesProduits(produits)
    }
  )
})
})

// Role : affiche la carte de chaque téléphone
// Paramètres : la carte de chaque téléphone
// Retour  : aucun 

function afficheLesProduits(products) {
  let section = document.getElementById("productsContainer")
  section.innerHTML = ""
  products.forEach(product => {
    let template = `<article class="product-card">
  
<a href="product.html" class="product-link">
            <div class="product-image">
              <img src="${product.thumbnail}" alt="iPhone 5s, vue de face">

            </div>
            <div class="product-info">
              <p class="product-brand">Apple</p>
              <h3>${product.title}</h3>
              <p class="product-description">${product.description}</p>
              <div class="product-meta flex align-center space-between">
                <span class="product-rating"><i class="fa-solid fa-star" aria-hidden="true"></i>${product.rating}</span>
                <span class="product-stock">${product.stock}</span>
              </div>
              <p class="product-price">${product.price}</p>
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

  })

}

// role : filtrer par marque
// parametres : la marque du tel
// retour : aucun

function afficheLesProduitsTriés(prods, filter) {

  if (filter === "Samsung") {
    return prods.filter(p => {
      return p.brand == "Samsung"
    })
  } else if (filter === "Apple") {
    return prods.filter(p => {
      return p.brand == "Apple"
    })
  } else if (filter === "Vivo") {
    return prods.filter(p => {
      return p.brand == "Vivo"
    })
  } else if (filter === "Oppo") {
    return prods.filter(p => {
      return p.brand == "Oppo"
    })
  } else if (filter === "Realme") {
    return prods.filter(p => {
      return p.brand == "Realme"
    })
  }else{
    return prods
  }
}
