const getStarted = document.getElementById("getStarted");
const home = document.getElementById("home");

const startBtn = document.getElementById("startBtn");
const emailInput = document.getElementById("email");
const contactInput = document.getElementById("contact");

const resolvedHistorySection = document.getElementById("resolvedHistory");
const resolvedItemsList = document.getElementById("resolvedItemsList");


let selectedItemIndex = null;


startBtn.addEventListener("click", () => {
  const email = emailInput.value;
  const contact = contactInput.value;

  if (email === "" || contact === "") {
    alert("Please fill in all fields.");
    return;
  }

  // Save to localStorage
  localStorage.setItem("email", email);
  localStorage.setItem("contact", contact);

  // Navigate to Home
  getStarted.style.display = "none";
  home.style.display = "block";
});

const reportLostSection = document.getElementById("reportLost");

// Home button
const reportLostBtn = document.querySelector("#home button");

reportLostBtn.addEventListener("click", () => {
  home.style.display = "none";
  reportLostSection.style.display = "block";
});

// Back button
document.getElementById("backToHomeFromLost").addEventListener("click", () => {
  reportLostSection.style.display = "none";
  home.style.display = "block";
});

document.getElementById("submitLost").addEventListener("click", () => {
  const itemName = document.getElementById("lostItemName").value;
  const location = document.getElementById("lostLocation").value;
  const date = document.getElementById("lostDate").value;
  const description = document.getElementById("lostDescription").value;

  if (!itemName || !location || !date || !description) {
    alert("Please fill in all fields.");
    return;
  }

  const lostItem = {
    type: "lost",
    itemName,
    location,
    date,
    description,
    status: "active"
  };

  let items = JSON.parse(localStorage.getItem("items")) || [];
  items.push(lostItem);
  localStorage.setItem("items", JSON.stringify(items));

  alert("Lost item reported successfully!");

  // Clear form
  document.getElementById("lostItemName").value = "";
  document.getElementById("lostLocation").value = "";
  document.getElementById("lostDate").value = "";
  document.getElementById("lostDescription").value = "";

  // Go back to Home
  reportLostSection.style.display = "none";
  home.style.display = "block";
});

const viewItemsSection = document.getElementById("viewItems");
const lostItemsList = document.getElementById("lostItemsList");
const foundItemsList = document.getElementById("foundItemsList");

// View All Items button (3rd button in Home)
const viewItemsBtn = document.querySelectorAll("#home button")[2];

viewItemsBtn.addEventListener("click", () => {
  home.style.display = "none";
  viewItemsSection.style.display = "block";
  displayItems();
});

document.getElementById("backToHomeFromView").addEventListener("click", () => {
  viewItemsSection.style.display = "none";
  home.style.display = "block";
});

function displayItems() {
  lostItemsList.innerHTML = "";
  foundItemsList.innerHTML = "";

  const items = JSON.parse(localStorage.getItem("items")) || [];

  items.forEach((item, index) => {
    if (item.status === "resolved") return;

    const li = document.createElement("li");
    li.textContent = item.itemName;
    li.style.cursor = "pointer";

    li.addEventListener("click", () => {
      selectedItemIndex = index;
      showItemDetail(item);
    });

    if (item.type === "lost") {
      lostItemsList.appendChild(li);
    } else {
      foundItemsList.appendChild(li);
    }
  });
}


const reportFoundSection = document.getElementById("reportFound");

// Home button (2nd button in Home)
const reportFoundBtn = document.querySelectorAll("#home button")[1];

reportFoundBtn.addEventListener("click", () => {
  home.style.display = "none";
  reportFoundSection.style.display = "block";
});

// Back button
document.getElementById("backToHomeFromFound").addEventListener("click", () => {
  reportFoundSection.style.display = "none";
  home.style.display = "block";
});

document.getElementById("submitFound").addEventListener("click", () => {
  const itemName = document.getElementById("foundItemName").value;
  const location = document.getElementById("foundLocation").value;
  const date = document.getElementById("foundDate").value;
  const description = document.getElementById("foundDescription").value;

  if (!itemName || !location || !date || !description) {
    alert("Please fill in all fields.");
    return;
  }

  const foundItem = {
    type: "found",
    itemName,
    location,
    date,
    description,
    status: "active"
  };

  let items = JSON.parse(localStorage.getItem("items")) || [];
  items.push(foundItem);
  localStorage.setItem("items", JSON.stringify(items));

  alert("Found item reported successfully!");

  // Clear form
  document.getElementById("foundItemName").value = "";
  document.getElementById("foundLocation").value = "";
  document.getElementById("foundDate").value = "";
  document.getElementById("foundDescription").value = "";

  // Go back to Home
  reportFoundSection.style.display = "none";
  home.style.display = "block";
});

function showItemDetail(item) {
  viewItemsSection.style.display = "none";
  document.getElementById("itemDetail").style.display = "block";

  document.getElementById("detailName").textContent = item.itemName;
  document.getElementById("detailType").textContent = item.type;
  document.getElementById("detailLocation").textContent = item.location;
  document.getElementById("detailDate").textContent = item.date;
  document.getElementById("detailDescription").textContent = item.description;
}

document.getElementById("resolveItemBtn").addEventListener("click", () => {
  let items = JSON.parse(localStorage.getItem("items")) || [];

  if (selectedItemIndex !== null) {
    items[selectedItemIndex].status = "resolved";
    localStorage.setItem("items", JSON.stringify(items));

    alert("Item marked as resolved!");

document.getElementById("itemDetail").style.display = "none";
resolvedHistorySection.style.display = "block";
displayResolvedItems();

  }
});

document.getElementById("backToViewItems").addEventListener("click", () => {
  document.getElementById("itemDetail").style.display = "none";
  viewItemsSection.style.display = "block";
});

function displayResolvedItems() {
  resolvedItemsList.innerHTML = "";

  const items = JSON.parse(localStorage.getItem("items")) || [];

  items.forEach(item => {
    if (item.status === "resolved") {
      const li = document.createElement("li");
      li.textContent = `${item.itemName} (${item.type})`;
      resolvedItemsList.appendChild(li);
    }
  });

  if (resolvedItemsList.innerHTML === "") {
    resolvedItemsList.innerHTML = "<li>No resolved items yet.</li>";
  }
}

document.getElementById("backToViewFromResolved").addEventListener("click", () => {
  resolvedHistorySection.style.display = "none";
  viewItemsSection.style.display = "block";
  displayItems();
});

const settingsSection = document.getElementById("settings");

document.getElementById("openSettings").addEventListener("click", () => {
  home.style.display = "none";
  settingsSection.style.display = "block";
});

document.getElementById("backFromSettings").addEventListener("click", () => {
  settingsSection.style.display = "none";
  home.style.display = "block";
});

const changeContactSection = document.getElementById("changeContact");

document.getElementById("changeContactBtn").addEventListener("click", () => {
  settingsSection.style.display = "none";
  changeContactSection.style.display = "block";

  document.getElementById("newEmail").value = localStorage.getItem("email") || "";
  document.getElementById("newContact").value = localStorage.getItem("contact") || "";
});

document.getElementById("saveContactChanges").addEventListener("click", () => {
  const email = document.getElementById("newEmail").value;
  const contact = document.getElementById("newContact").value;

  if (!email || !contact) {
    alert("Please fill in all fields.");
    return;
  }

  localStorage.setItem("email", email);
  localStorage.setItem("contact", contact);

  alert("Contact info updated successfully!");
});

document.getElementById("backFromChangeContact").addEventListener("click", () => {
  changeContactSection.style.display = "none";
  settingsSection.style.display = "block";
});

const instructionsSection = document.getElementById("appInstructions");

document.getElementById("appInstructionsBtn").addEventListener("click", () => {
  settingsSection.style.display = "none";
  instructionsSection.style.display = "block";
});

document.getElementById("backFromInstructions").addEventListener("click", () => {
  instructionsSection.style.display = "none";
  settingsSection.style.display = "block";
});

const aboutSection = document.getElementById("aboutDevelopers");

document.getElementById("aboutDevelopersBtn").addEventListener("click", () => {
  settingsSection.style.display = "none";
  aboutSection.style.display = "block";
});

document.getElementById("backFromAbout").addEventListener("click", () => {
  aboutSection.style.display = "none";
  settingsSection.style.display = "block";
});

document.getElementById("viewResolvedBtn").addEventListener("click", () => {
  home.style.display = "none";
  resolvedHistorySection.style.display = "block";
  displayResolvedItems();
});
