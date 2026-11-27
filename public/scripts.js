const form = document.querySelector(".inputinfo");

const productName = document.querySelector("#Produktnamn");
const price = document.querySelector("#Pris");
const sku = document.querySelector("#SKU");
const description = document.querySelector("#Beskrivning");

const productList = document.querySelector("#product-list");

form.addEventListener("submit", async function (event) {
  event.preventDefault();

  const nameValue = productName.value;
  const priceValue = price.value;
  const skuValue = sku.value;
  const descriptionValue = description.value;

  const product = {
    name: nameValue,
    price: priceValue,
    sku: skuValue,
    description: descriptionValue,
  };

  const response = await fetch("/api/products", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(product),
  });

  const result = await response.json();

  if (response.ok) {
    console.log("Produkten har sparats!");

    form.reset();

    loadProducts();
  } else {
    alert(result.error);
  }
});

async function loadProducts() {
  const response = await fetch("/api/products");

  const products = await response.json();

  productList.innerHTML = "";

  products.forEach((product) => {
    const newRow = document.createElement("tr");

    const nameCell = document.createElement("td");
    const priceCell = document.createElement("td");
    const skuCell = document.createElement("td");
    const deleteCell = document.createElement("td");

    nameCell.textContent = product.Produktnamn;
    priceCell.textContent = product.Pris + " kr";
    skuCell.textContent = product.SKU;

    const deleteButton = document.createElement("button");

    deleteButton.textContent = "Ta bort";
    deleteButton.type = "button";

    deleteButton.addEventListener("click", async function () {
      try {
        const response = await fetch(`/api/products/${product.ID}`, {
          method: "DELETE",
        });
        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.error || "Kunde inte ta bort produkten.");
        }

        newRow.remove();
      } catch (error) {
        alert(error.message);
      }
    });

    deleteCell.appendChild(deleteButton);

    newRow.append(nameCell, priceCell, skuCell, deleteCell);

    productList.appendChild(newRow);
  });
}

loadProducts();
