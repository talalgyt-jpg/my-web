const state = {
  currentRole: null,
  selectedOrderId: null,
  credentials: getStoredCredentials(),
  menu: [
    {
      id: 1,
      name: "Cheese Burger",
      category: "food",
      price: 21,
      image: "https://commons.wikimedia.org/wiki/Special:Redirect/file/A%20cheeseburger.jpg",
    },
    {
      id: 2,
      name: "Double Beef Burger",
      category: "food",
      price: 29,
      image: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Cheeseburger.jpg",
    },
    {
      id: 3,
      name: "Spicy Chicken Sandwich",
      category: "food",
      price: 24,
      image: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Cheeseburger%20%282%29.jpg",
    },
    {
      id: 4,
      name: "Chicken Nuggets 6 pcs",
      category: "food",
      price: 18,
      image: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Chickennuggets.jpg",
    },
    {
      id: 5,
      name: "French Fries Small",
      category: "food",
      price: 8,
      image: "https://commons.wikimedia.org/wiki/Special:Redirect/file/French%20Fries.JPG",
    },
    {
      id: 6,
      name: "French Fries Large",
      category: "food",
      price: 12,
      image: "https://commons.wikimedia.org/wiki/Special:Redirect/file/French%20Fries.jpg",
    },
    {
      id: 7,
      name: "Cola",
      category: "drinks",
      price: 7,
      image: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Cola%20drinks.jpg",
    },
    {
      id: 8,
      name: "Orange Juice",
      category: "drinks",
      price: 9,
      image: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Orange-juice.png",
    },
    {
      id: 9,
      name: "Vanilla Sundae",
      category: "food",
      price: 10,
      image: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Ice%20cream%20sundae.jpg",
    },
    {
      id: 10,
      name: "Apple Pie",
      category: "food",
      price: 11,
      image: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Apple%20pie%20slice.jpg",
    },
    {
      id: 11,
      name: "Big Burger Meal",
      category: "meals",
      price: 32,
      image: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Cheeseburger.jpg",
    },
    {
      id: 12,
      name: "Crispy Chicken Meal",
      category: "meals",
      price: 31,
      image: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Chickennuggets.jpg",
    },
    {
      id: 13,
      name: "Kids Meal",
      category: "meals",
      price: 24,
      image: "https://commons.wikimedia.org/wiki/Special:Redirect/file/French%20Fries.JPG",
    },
    {
      id: 14,
      name: "Family Box Offer",
      category: "offers",
      price: 59,
      image: "https://commons.wikimedia.org/wiki/Special:Redirect/file/My%20Chicken%20Nuggets.jpg",
    },
    {
      id: 15,
      name: "Lunch Combo Offer",
      category: "offers",
      price: 27,
      image: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Cheeseburger.png",
    },
    {
      id: 16,
      name: "2 Burgers Deal",
      category: "offers",
      price: 39,
      image: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Homemade%20cheeseburger.jpg",
    },
  ],
  orders: [
    {
      id: 1,
      customer: "Order #1",
      itemId: 1,
      quantity: 2,
      status: "open",
      createdBy: "cashier",
    },
  ],
};

const loginMessage = document.getElementById("loginMessage");
const dashboardTitle = document.getElementById("dashboardTitle");
const dashboardSubtitle = document.getElementById("dashboardSubtitle");
const sessionRoleLabel = document.getElementById("sessionRoleLabel");
const logoutBtn = document.getElementById("logoutBtn");
const orderForm = document.getElementById("orderForm");
const completeOrderBtn = document.getElementById("completeOrderBtn");
const menuSelect = document.getElementById("menuSelect");
const quantityInput = document.getElementById("quantityInput");
const orderList = document.getElementById("orderList");
const menuForm = document.getElementById("menuForm");
const menuName = document.getElementById("menuName");
const menuCategory = document.getElementById("menuCategory");
const menuPrice = document.getElementById("menuPrice");
const menuList = document.getElementById("menuList");
const menuGallery = document.getElementById("menuGallery");
const passwordForm = document.getElementById("passwordForm");
const passwordRole = document.getElementById("passwordRole");
const newPassword = document.getElementById("newPassword");
const passwordMessage = document.getElementById("passwordMessage");
const openOrdersCount = document.getElementById("openOrdersCount");
const completedOrdersCount = document.getElementById("completedOrdersCount");
const totalSalesValue = document.getElementById("totalSalesValue");
let orderSequence = 2;
const categoryLabels = {
  food: "Food",
  drinks: "Drinks",
  meals: "Meals",
  offers: "Offers",
};

function getStoredCredentials() {
  const saved = localStorage.getItem("restaurantCredentials");
  return saved
    ? JSON.parse(saved)
    : {
        cashier: "cashier123",
        manager: "manager456",
      };
}

function persistCredentials() {
  localStorage.setItem("restaurantCredentials", JSON.stringify(state.credentials));
}

function getSessionRole() {
  return localStorage.getItem("restaurantSessionRole");
}

function clearSession() {
  localStorage.removeItem("restaurantSessionRole");
}

function currency(value) {
  return new Intl.NumberFormat("ar-SA", {
    style: "currency",
    currency: "SAR",
    maximumFractionDigits: 2,
  }).format(value);
}

function getMenuItem(itemId) {
  return state.menu.find((item) => item.id === itemId);
}

function updateRoleVisibility() {
  const managerOnly = document.querySelectorAll(".manager-only");
  const isManager = state.currentRole === "manager";

  managerOnly.forEach((node) => {
    node.classList.toggle("hidden", !isManager);
  });

  completeOrderBtn.disabled = !state.currentRole;
  orderForm.querySelector("button[type='submit']").disabled = !state.currentRole;
}

function renderMenuOptions() {
  menuSelect.innerHTML = "";

  Object.keys(categoryLabels).forEach((categoryKey) => {
    const categoryItems = state.menu.filter((item) => item.category === categoryKey);

    if (categoryItems.length === 0) {
      return;
    }

    const group = document.createElement("optgroup");
    group.label = categoryLabels[categoryKey];

    categoryItems.forEach((item) => {
      const option = document.createElement("option");
      option.value = item.id;
      option.textContent = `${item.name} - ${currency(item.price)}`;
      group.appendChild(option);
    });

    menuSelect.appendChild(group);
  });
}

function renderMenuList() {
  menuList.innerHTML = "";

  Object.keys(categoryLabels).forEach((categoryKey) => {
    const categoryItems = state.menu.filter((item) => item.category === categoryKey);

    if (categoryItems.length === 0) {
      return;
    }

    const section = document.createElement("section");
    section.className = "category-block";
    section.innerHTML = `<h4>${categoryLabels[categoryKey]}</h4>`;

    categoryItems.forEach((item) => {
      const row = document.createElement("div");
      row.className = "list-item";
      row.innerHTML = `
        <div class="list-item-top">
          <strong>${item.name}</strong>
          <span>${currency(item.price)}</span>
        </div>
        <p class="meta">${categoryLabels[item.category]} item.</p>
      `;
      section.appendChild(row);
    });

    menuList.appendChild(section);
  });
}

function renderMenuGallery() {
  menuGallery.innerHTML = "";

  Object.keys(categoryLabels).forEach((categoryKey) => {
    const section = document.createElement("section");
    section.className = "category-block";

    const categoryItems = state.menu.filter((item) => item.category === categoryKey);
    if (categoryItems.length === 0) {
      return;
    }

    const title = document.createElement("h4");
    title.textContent = categoryLabels[categoryKey];
    section.appendChild(title);

    const grid = document.createElement("div");
    grid.className = "menu-card-grid";

    categoryItems.forEach((item) => {
      const card = document.createElement("article");
      card.className = "menu-card";
      card.innerHTML = `
        <img src="${item.image}" alt="${item.name}" class="menu-card-image">
        <div class="menu-card-body">
          <div class="list-item-top">
            <strong>${item.name}</strong>
            <span>${currency(item.price)}</span>
          </div>
          <p class="meta">${categoryLabels[item.category]}</p>
        </div>
      `;
      grid.appendChild(card);
    });

    section.appendChild(grid);
    menuGallery.appendChild(section);
  });
}

function renderOrders() {
  orderList.innerHTML = "";

  if (state.orders.length === 0) {
    const empty = document.createElement("div");
    empty.className = "list-item";
    empty.textContent = "No orders yet.";
    orderList.appendChild(empty);
    return;
  }

  state.orders.forEach((order) => {
    const item = getMenuItem(order.itemId);
    const total = item.price * order.quantity;
    const card = document.createElement("button");
    card.type = "button";
    card.className = `list-item ${state.selectedOrderId === order.id ? "selected" : ""}`;
    card.innerHTML = `
      <div class="list-item-top">
        <strong>${order.customer}</strong>
        <span class="status-pill ${order.status === "complete" ? "complete" : ""}">
          ${order.status}
        </span>
      </div>
      <div>${item.name} x ${order.quantity}</div>
      <p class="meta">Total: ${currency(total)} | Created by: ${order.createdBy}</p>
    `;

    card.addEventListener("click", () => {
      state.selectedOrderId = order.id;
      renderOrders();
    });

    orderList.appendChild(card);
  });
}

function renderStats() {
  const openOrders = state.orders.filter((order) => order.status === "open");
  const completedOrders = state.orders.filter((order) => order.status === "complete");
  const totalSales = completedOrders.reduce((sum, order) => {
    const item = getMenuItem(order.itemId);
    return sum + item.price * order.quantity;
  }, 0);

  openOrdersCount.textContent = String(openOrders.length);
  completedOrdersCount.textContent = String(completedOrders.length);
  totalSalesValue.textContent = currency(totalSales);
}

function renderAll() {
  renderMenuOptions();
  renderMenuList();
  renderMenuGallery();
  renderOrders();
  renderStats();
  updateRoleVisibility();
}

function login(role, password) {
  if (state.credentials[role] !== password) {
    loginMessage.textContent = "Incorrect password for selected role.";
    return;
  }

  state.currentRole = role;
  loginMessage.textContent = "";
  dashboardTitle.textContent = `${role[0].toUpperCase()}${role.slice(1)} Dashboard`;
  dashboardSubtitle.textContent =
    role === "manager"
      ? "Manager access: sales reports, menu changes, and password updates."
      : "Cashier access: fast counter ordering and payment completion.";
  sessionRoleLabel.textContent = role;

  renderAll();
}

function logout() {
  clearSession();
  window.location.href = "index.html";
}

logoutBtn.addEventListener("click", logout);

orderForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!state.currentRole) {
    loginMessage.textContent = "Please log in first.";
    return;
  }

  const newOrder = {
    id: Date.now(),
    customer: `Order #${orderSequence}`,
    itemId: Number(menuSelect.value),
    quantity: Number(quantityInput.value),
    status: "open",
    createdBy: state.currentRole,
  };

  orderSequence += 1;
  state.orders.unshift(newOrder);
  state.selectedOrderId = newOrder.id;
  quantityInput.value = "1";
  loginMessage.textContent = "New order added.";
  renderAll();
});

completeOrderBtn.addEventListener("click", () => {
  if (!state.currentRole) {
    loginMessage.textContent = "Please log in first.";
    return;
  }

  const selectedOrder = state.orders.find((order) => order.id === state.selectedOrderId);

  if (!selectedOrder) {
    loginMessage.textContent = "Select an order to complete.";
    return;
  }

  if (selectedOrder.status === "complete") {
    loginMessage.textContent = "That order is already complete.";
    return;
  }

  selectedOrder.status = "complete";
  loginMessage.textContent = "Order marked as complete.";
  renderAll();
});

menuForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (state.currentRole !== "manager") {
    passwordMessage.textContent = "Only the manager can add menu items.";
    return;
  }

  state.menu.push({
    id: Date.now(),
    name: menuName.value.trim(),
    category: menuCategory.value,
    price: Number(menuPrice.value),
    image: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Cheeseburger.jpg",
  });

  menuName.value = "";
  menuCategory.value = "food";
  menuPrice.value = "";
  passwordMessage.textContent = "";
  renderAll();
});

passwordForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (state.currentRole !== "manager") {
    passwordMessage.textContent = "Only the manager can update passwords.";
    return;
  }

  if (!newPassword.value.trim()) {
    passwordMessage.textContent = "Password cannot be empty.";
    return;
  }

  state.credentials[passwordRole.value] = newPassword.value.trim();
  persistCredentials();
  passwordMessage.textContent = `${passwordRole.value} password updated successfully.`;
  newPassword.value = "";
});

const activeRole = getSessionRole();

if (!activeRole) {
  window.location.href = "index.html";
} else {
  login(activeRole, state.credentials[activeRole]);
}
