const API = "https://dummyjson.com/products?limit=0";
const CATEGORY_API = "https://dummyjson.com/products/categories";


const productsContainer = document.querySelector("#products-container");
const productsCategory = document.querySelector("#category-filters");

let allCategories = []

function formatCategory(category) {
  return category.replace("-", " ");

}


async function fetchProducts(validUrl) {
  productsContainer.innerHTML = "Loading..."
  try {
    const response = await fetch(validUrl);
    const data = await response.json();
    // console.log(data);
    renderProducts(data.products)

  }
  catch (error) {
    console.log(error);

  }
}

//show Products 
function renderProducts(data) {
  productsContainer.innerHTML = "";
  data.forEach((p) => {
    let article = document.createElement("article");
    article.className = "bg-white border border-slate-200 rounded-lg p-4 flex flex-col justify-between hover:border-slate-300 hover:shadow-sm transition"
    article.innerHTML = `
          <div class="h-48 w-full flex items-center justify-center p-3 mb-4 bg-white">
            <img src=${p.thumbnail} alt="${p.title}" class="max-h-full max-w-full object-contain" loading="lazy">
          </div>
          <div class="flex-grow flex flex-col">
            <span class="text-xs font-semibold text-teal-700 uppercase tracking-wider mb-1">
              ${formatCategory(p.category)}
            </span>
            <h2 class="font-semibold text-slate-900 text-sm mb-2 line-clamp-2" title="${p.title}">
              ${p.title}
            </h2>
            <div class="mt-auto pt-2">
              <span class="text-lg font-bold text-slate-900">
                ₹${(p.price * 96.29).toFixed(2)}
              </span>
            </div>
            <a href="product-details.html"
              class="mt-4 block w-full text-center bg-teal-700 hover:bg-teal-800 text-white text-sm font-medium py-2 px-4 rounded transition">
              View Details
            </a>
          </div>
        `
    productsContainer.append(article);


  })

}

async function fetchCategory() {
  try {
    const response = await fetch(CATEGORY_API);
    const data = await response.json();
    // console.log(data);
    allCategories = [{ name: "all", slug: "all", url: API }, ...data]
    renderCategory()

  }
  catch (error) {
    console.log(error);

  }
}


function renderCategory(currentCategory = "all") {
  productsCategory.innerHTML = "";
  allCategories.forEach(({ name, slug, url }) => {
    let button = document.createElement("button");
    if (currentCategory === slug) {
      button.className = "px-4 py-1.5 rounded-md text-sm font-medium capitalize bg-teal-700 text-white transition";
    }
    else {
      button.className = "px-4 py-1.5 rounded-md text-sm font-medium bg-white capitalize text-slate-700 border border-slate-300 hover:bg-slate-100 transition"
    }
    button.type = "button"
    button.textContent = name;
    button.dataset.category = slug
    button.dataset.url = url
    productsCategory.append(button);

  })

}



productsCategory.addEventListener("click", (e) => {
  e.stopPropagation();

  const element = e.target

  if (element.type === "button") {
    const slug = element.dataset.category;
    const url = element.dataset.url;
    // console.log(slug);
    // console.log(url);
    // element.className = "px-4 py-1.5 rounded-md text-sm font-medium capitalize bg-teal-700 text-white transition";

    renderCategory(slug); // jetate click korbo function ta abr cholbe hobe and seta highlight hobe
    fetchProducts(url);

  }

})

fetchProducts(API)
fetchCategory()


function init() {

}