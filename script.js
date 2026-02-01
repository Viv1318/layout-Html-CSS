fetch("./data.json")
  .then((response) => response.json())
  .then((data) => {
    console.log(data);
    returnData(data);
  });

function returnData(data) {
  const ulProduct = document.querySelector(".goods__list");
  data.forEach((product) => {
    ulProduct.insertAdjacentHTML(
      "beforeend",
      `
        <li class="goods__item product">
            <div class="product__image-wrapper">
              <img class="product__image" src="${product.img}" alt="${product.title}">
              <button class="product__add" data-id="${product.id}">Add to Cart</button>
            </div>
            <div class="product__content product">
              <h3 class="product__title">${product.title}</h3>
              <p class="product__description">${product.text}
              </p>
              <p class="product__price">$${product.price}</p>
            </div>

          </li>
            `
    );
  });

  function addToCart(productId) {
    const product = data.find((product) => product.id === productId);
    if (product) {
      const cartList = document.querySelector(".product__list");
      cartList.insertAdjacentHTML(
        "beforeend",
        `
      <li class="product__cart">
                      <div class="product__cart_good">
                        <img
                          class="product__cart_image"
                          src="${product.img}"
                          alt="${product.title}"
                        />
                        <div class="product__cart_info">
                          <h2 class="product__cart_name">${product.title}</h2>
                          <div class="product__cart_parametrs">
                            <p class="product__cart_parametrs-price">
                              Price: <span class="price-number">$${product.price}</span>
                            </p>
                            <p class="product__cart_parametrs-color">
                              Color: <span class="color-color">${product.color}</span>
                            </p>
                            <p class="product__cart_parametrs-size">
                              Size: <span class="color-color">${product.size}</span>
                            </p>
                            <div class="quantity">
                              <p class="product__cart_parametrs-quantity">
                                Quantity:
                              </p>
                              <input
                                type="number"
                                value="2"
                                class="product__cart_parametrs-quantity-number"
                              />
                            </div>
                          </div>
                        </div>
    
                        <button class="product__cart_delete">
                          <svg
                            class="product__cart_delete-svg"
                            width="18"
                            height="18"
                            viewBox="0 0 18 18"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M11.2453 9L17.5302 2.71516C17.8285 2.41741 17.9962 2.01336 17.9966 1.59191C17.997 1.17045 17.8299 0.76611 17.5322 0.467833C17.2344 0.169555 16.8304 0.00177586 16.4089 0.00140366C15.9875 0.00103146 15.5831 0.168097 15.2848 0.465848L9 6.75069L2.71516 0.465848C2.41688 0.167571 2.01233 0 1.5905 0C1.16868 0 0.764125 0.167571 0.465848 0.465848C0.167571 0.764125 0 1.16868 0 1.5905C0 2.01233 0.167571 2.41688 0.465848 2.71516L6.75069 9L0.465848 15.2848C0.167571 15.5831 0 15.9877 0 16.4095C0 16.8313 0.167571 17.2359 0.465848 17.5342C0.764125 17.8324 1.16868 18 1.5905 18C2.01233 18 2.41688 17.8324 2.71516 17.5342L9 11.2493L15.2848 17.5342C15.5831 17.8324 15.9877 18 16.4095 18C16.8313 18 17.2359 17.8324 17.5342 17.5342C17.8324 17.2359 18 16.8313 18 16.4095C18 15.9877 17.8324 15.5831 17.5342 15.2848L11.2453 9Z"
                              fill="#575757"
                            />
                          </svg>
                        </button>
                      </div>
                    </li>
      `
      );
    }
  }

  
  
  document.addEventListener("click", (e) => {
    if (e.target.closest(".product__cart_delete")) {
      const item = e.target.closest(".product__cart");
      if (item) {
        item.remove();
      }
    }
  });
  // Обработчик клика на кнопки "Add to Cart"

  document.addEventListener("click", (e) => {
    if (e.target && e.target.classList.contains("product__add")) {
      const productId = parseInt(e.target.getAttribute("data-id"), 10);
      addToCart(productId);
    }
  });

  document.addEventListener('DOMContentLoaded', () => {
  ulProduct(data);
  });
}

