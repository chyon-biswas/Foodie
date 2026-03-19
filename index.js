var swiper = new Swiper(".mySwiper", {
  loop: true,
  navigation: {
    nextEl: "#next",
    prevEl: "#prev",
  },
});



window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  const mainContent = document.getElementById('main-content');

  loader.style.display = 'none';       
  mainContent.style.display = 'block'; 
});


const carticon = document.querySelector(".cart-icon");
const carttab = document.querySelector(".cart-tab");
const closeBtn = document.querySelector(".close-btn");
const cardList = document.querySelector(".card-list");
const cartlist = document.querySelector(".cart-list");
const cartTotal = document.querySelector('.cart-total');
const cartValue = document.querySelector('.cart-value');
const hamber = document.querySelector('.bars');
const mobileMenu = document.querySelector('.mobile-manu');
const bars = document.querySelector('.menu-icon');


carticon.addEventListener("click", () =>
  carttab.classList.add("cart-tab-active"),
);
closeBtn.addEventListener("click", () =>
  carttab.classList.remove("cart-tab-active"),
);


hamber.addEventListener('click', ()=> mobileMenu.classList.toggle('mobile-manu-active'));
hamber.addEventListener('click', () => {
  bars.classList.toggle('fa-bars');
  bars.classList.toggle('fa-xmark');
});

let productList = [];
let cartproduct = [];

const updateTotals = () => {
  let totalPrice = 0;
  let totalQuantity = 0;

  document.querySelectorAll('.item').forEach(item => {

    const quantity = parseInt(item.querySelector('.quantity-value').textContent)
    const price = parseFloat(item.querySelector('.item-total').textContent.replace("$", ""));
    totalPrice += price;
    totalQuantity += quantity;
  });
  cartTotal.textContent = `$${totalPrice.toFixed(2)}`;
  cartValue.textContent = totalQuantity;
} ;

const showCards = () => {
  productList.forEach((product) => {
    const orderCard = document.createElement("div");
    orderCard.classList.add("order-card");

    orderCard.innerHTML = `
    <div class="card-image ">
      <img src="${product.image}">
    </div>
    <h4>${product.name}</h4>
    <h4 class="price">${product.price}</h4>
    <a href="#" class="btn card-btn">Add to Cart</a>
    `;

    cardList.appendChild(orderCard);

    const cardBtn = orderCard.querySelector(".card-btn");

    cardBtn.addEventListener("click", (e) => {
      e.preventDefault();
      addToCart(product);
    });
  });
};

const addToCart = (product) => {
  const exisitingProduct = cartproduct.find((item) => item.id === product.id);
  if (exisitingProduct) {
    alert("Item already in your Cart!");
    return;
  }

  cartproduct.push(product);

  let quantity = 1;
  let price = parseFloat(product.price.replace("$", ""));

  const cartItem = document.createElement("div");
  cartItem.classList.add("item");

  cartItem.innerHTML = `
    <div class="item-image">
      <img src="${product.image}">
     </div>
      <div class="detali">
        <h4>${product.name}</h4>
          <h4 class="item-total">${product.price}</h4>
        </div>
        <div class="flex">
        <a href="#" class="quantity-btn minus">
          <i class="fa-solid fa-minus"></i>
          </a>
        <h4 class="quantity-value">${quantity}</h4>
        <a href="#" class="quantity-btn plus">
        <i class="fa-solid fa-plus"></i>
        </a>
    </div>
  `;
  cartlist.appendChild(cartItem);

  updateTotals();

  const plusBtn = cartItem.querySelector(".plus");
  const minusBtn = cartItem.querySelector(".minus");
  const quantityValue = cartItem.querySelector(".quantity-value");
  const itemTotal = cartItem.querySelector(".item-total");

  plusBtn.addEventListener("click", (e) => {
    e.preventDefault();
    quantity++;
    quantityValue.textContent = quantity;
    itemTotal.textContent = `$${(price * quantity).toFixed(2)}`;
    updateTotals();
  });

  minusBtn.addEventListener("click", (e) => {
    e.preventDefault();
    if (quantity > 1) {
      quantity--;
      quantityValue.textContent = quantity;
      itemTotal.textContent = `$${(price * quantity).toFixed(2)}`;
      updateTotals();
    } else {
      cartItem.classList.add("slide-out");

      setTimeout(() => {
        cartItem.remove();
        cartproduct = cartproduct.filter((item) => item.id !== product.id);
         updateTotals();
      }, 300);
    }
  });
};

const initApp = () => {
  fetch("products.json")
    .then((response) => response.json())
    .then((data) => {
      productList = data;
      showCards();
      console.log(productList);
    });
};

initApp();
