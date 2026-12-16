let favorites =[]
const folderName = "smartphones";
let products;
fetch(`data/${folderName}/products.json`).then(res => res.json()).then(data => {
  console.log(data);
  products = data.products;
  afficheLesProduits(data.products)
  trierParBarre(data.price)

  // je selectionne tout mes boutons favoris
  // sur chacun d'entre eux je pose un ecouteur
  // en cliquant, le bouton devient favori ou ne le devient plus




  let categoriefilter = document.querySelectorAll(".control-group.brand-filter input")
  categoriefilter.forEach(categorie => {
    categorie.addEventListener("change", () => {

      let produits = afficheLesProduitsTriés(data.products, categorie.value)
      afficheLesProduits(produits)
    }
    )
  })


  // filtre par marque 

  let categorieFilter1 = document.getElementById("sort-products")
  categorieFilter1.addEventListener("change", () => {
    let products1 = trierParDerouler(data.products, categorieFilter1.value)
    afficheLesProduits(products1)
  })

  // filtre par nom (pendant que le visiteur tape)

  let recherche = document.getElementById("search-products")
  recherche.addEventListener("input", () => {
    let produits = []
    products.forEach(elt => {
      if (elt.title.toLowerCase().includes(recherche.value.toLowerCase())) {
        produits.push(elt)
      }
    })
    afficheLesProduits(produits)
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
  
<a href="product.html?id=${product.id}" class="product-link">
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
            <button data-id="${product.id}" class="favorite-button" type="button" aria-label="Ajouter ${product.title} aux favoris">
              <i class="fa-regular fa-heart" aria-hidden="true"></i>
              <i class="fa-solid fa-heart hidden" aria-hidden="true"></i>
            </button>
          </div>
          </article>`


    section.innerHTML += template

   

  })
 fave()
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
  } else {
    return prods
  }
};

if (sortSelect.value === "alphabetical") ((a, b) => a.title.localeCompare(b.title))




function trierParDerouler(products, filtre) {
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
};


function trierParBarre() {
  let prix = document.getElementById("max-price");
  prix.addEventListener("input", () => {
    //console.log(prix.value)
    let max = Number(prix.value);
    let produitFiltre = products.filter((p) => p.price <= max);
    afficheLesProduits(produitFiltre)
  })
}


function fave() {
  let boutons = document.querySelectorAll(".favorite-button")
  boutons.forEach(bouton => {
    bouton.addEventListener("click", () => {
      
          let id = bouton.getAttribute("data-id")
          console.log(id)

          // je l'ajoute a mon tableau de favoris si il n'y est pas
         if(favorites.includes(id)){
            // je l'eneleve
            favorites.filter(e=>{return e.id !== id})
          }else{
            favorites.push(id)
          }
          
          
      
    
      let favori = bouton.closest('.product-card')
      console.log(favori)
      favori.classList.toggle("is-favorite")
    })
  })

}





