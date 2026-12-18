let cart = [];
function addToCart(name, price) {
  cart.push({ name, price });
  updateCart();
}

function removeItem(index) {
  cart.splice(index, 1);
  updateCart();
}

function updateCart() {
  const cartItems = document.getElementById("cartItems");
  const cartCount = document.getElementById("cartCount");
  const carTotal = document.getElementById("cartTotal");

  cartCount.innerText = cart.length;

  if (cart.length === 0) {
    cartItems.innerHTML =
      '<p class="text-muted text-center mt-5">Your bag is empty</p>';
    carTotal.innerText = 0;
    return;
  }

  let html = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;
    html += `
        <div class="d-flex justify-content-between align-items-center border-bottom py-2">
        <div>
        <p class="mb-0 fw-semibold small">${item.name}</p>
        <span class="text-muted small">₹${item.price}</span>
        </div>
        <button class="btn btn-sm btn-outline-danger rounded-pill" onclick="removeItem(${index})">
        &times;
        </button>
        </div>
        `;
  });

  cartItems.innerHTML = html;
  carTotal.innerText = total;
}

let wishList = [];

function addToWishList(name, price) {
  wishList.push({ name, price });
  updateWishlist();
}

function removeWishItem(index) {
  wishList.splice(index, 1);
  updateWishlist();
}

function updateWishlist() {
  const wishItems = document.getElementById("wishItems");
  const wishListCount = document.getElementById("wishListCount");

  wishListCount.innerText = wishList.length;

  if (wishList.length === 0) {
    wishItems.innerHTML =
      '<p class="text-muted text-center mt-5">Your Wishlist is empty.</p>';
    return;
  }

  let html = "";

  wishList.forEach((item, index) => {
    html += `
      <div class="d-flex justify-content-between align-items-center border-bottom py-2">
        <div>
          <p class="mb-0 fw-semibold small">${item.name}</p>
          <span class="text-muted small">₹${item.price}</span>
        </div>
        <button class="btn btn-sm btn-outline-danger rounded-pill" onclick="removeWishItem(${index})">
          &times;
        </button>
      </div>
    `;
  });

  wishItems.innerHTML = html;
}

let search = document.getElementById("search");
search.addEventListener("input", () => {
  let text = search.value.toLowerCase();
  let cards = document.querySelectorAll(".col-12.col-sm-6.col-lg-3");

  cards.forEach((card) => {
    let title = card.querySelector(".card-title").innerText.toLowerCase();

    if (title.includes(text)) {
      card.classList.remove("d-none");
    } else {
      card.classList.add("d-none");
    }
  });
});

let filterBtn = document.querySelectorAll(".filter-btn");

filterBtn.forEach((btn) => {
  btn.addEventListener("click", () => {
    let btnText = btn.innerText.toLowerCase();
    let cards = document.querySelectorAll(".col-12.col-sm-6.col-lg-3");

    cards.forEach((card) => {
      let cardText = card.innerText.toLowerCase();

      if (btnText === "all" || cardText.includes(btnText)) {
        card.classList.remove("d-none");
      } else {
        card.classList.add("d-none");
      }
    });
  });
});

let rows = document.querySelectorAll(".container.my-5 .row.g-4");
document.querySelectorAll(".col-12.col-sm-6.col-lg-3").forEach((card) => {
  rows[0].append(card);
});

// document.getElementById("btn-travel").addEventListener("click", () => {
//   document.getElementById("travel").click();
// });

document.querySelectorAll(".btn-travel").forEach((travel) => {
  travel.addEventListener("click",() => {
    document.getElementById("travel").click();
  })
})

// document.getElementById("btn-pop").addEventListener("click", () => {
//   document.getElementById("pop").click();
// });

document.querySelectorAll(".btn-pop").forEach((pop) => {
  pop.addEventListener("click",() => {
    document.getElementById("pop").click();
  })
})

// document.getElementById("btn-custom").addEventListener("click", () => {
//   document.getElementById("custom").click();
// });

document.querySelectorAll(".btn-custom").forEach((custom) => {
  custom.addEventListener("click",() => {
    document.getElementById("custom").click();
  });
});

let originalCards = Array.from(
  document.querySelectorAll(".col-12.col-sm-6.col-lg-3"),
);

document.getElementById("sortSelect").addEventListener("change", (e) => {
  let sortValue = e.target.value;
  let sortedCards = [...originalCards];

  if (sortValue === "price") {
    sortedCards.sort((a, b) => {
      let priceA = Number(
        a.querySelector(".fw-bold.fs-5").innerText.replace("₹", ""),
      );
      let priceB = Number(
        b.querySelector(".fw-bold.fs-5").innerText.replace("₹", ""),
      );
      return priceA - priceB;
    });
  } else if (sortValue === "high") {
    sortedCards.sort((a, b) => {
      let priceA = Number(
        a.querySelector(".fw-bold.fs-5").innerText.replace("₹", ""),
      );
      let priceB = Number(
        b.querySelector(".fw-bold.fs-5").innerText.replace("₹", ""),
      );
      return priceB - priceA;
    });
  }
  sortedCards.forEach((card) => rows[0].append(card));
});

document.querySelectorAll(".btn-new-drops").forEach((btn) => {
  btn.addEventListener("click", () => {
  let cards = document.querySelectorAll(".col-12.col-sm-6.col-lg-3");

  cards.forEach((card) => {
    let cardText = card.innerText.toLowerCase();

    if (cardText.includes("new")) {
      card.classList.remove("d-none");
    } else {
      card.classList.add("d-none");
    }
  });
});
});

document.querySelectorAll(".btn-craft").forEach((btn) => {
  btn.addEventListener("click",() => {
    document.querySelectorAll(".col-12.col-sm-6.col-lg-3").forEach((card) => {
      let cardText = card.innerText.toLowerCase();
      
      if(cardText.includes("wood") || cardText.includes("resin")){
        card.classList.remove("d-none");
      }else{
        card.classList.add("d-none");
      }
    });
  });
});

document.querySelectorAll(".btn-craft").forEach((btn) => {
  btn.addEventListener("click", () => {
  let cards = document.querySelectorAll(".col-12.col-sm-6.col-lg-3");

  cards.forEach((card) => {
    let cardText = card.innerText.toLowerCase();

    if (cardText.includes("craft")) {
      card.classList.remove("d-none");
    } else {
      card.classList.add("d-none");
    }
  });
});
});

