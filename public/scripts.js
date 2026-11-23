const form = document.querySelector(".inputinfo");

const productName = document.querySelector("#Produktnamn");
const price = document.querySelector("#Pris");
const sku = document.querySelector("#SKU");
const description = document.querySelector("#Beskrivning");

const productList = document.querySelector("#product-list");

form.addEventListener("submit", async function(event) {

    event.preventDefault();

    // Hämta värden från formuläret
    const nameValue = productName.value;
    const priceValue = price.value;
    const skuValue = sku.value;
    const descriptionValue = description.value;

    // Skapa ett objekt med produktinformationen
    const product = {
        name: nameValue,
        price: priceValue,
        sku: skuValue,
        description: descriptionValue
    };

    // Skicka informationen till servern
    const response = await fetch("/api/products", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(product)
    });

    const result = await response.json();

    // Kontrollera om produkten sparades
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

    // Töm tabellen innan vi lägger in produkterna
    productList.innerHTML = "";

    // Gå igenom alla produkter
    products.forEach(product => {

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

        deleteButton.addEventListener("click", function() {
            newRow.remove();
        });

        deleteCell.appendChild(deleteButton);

        newRow.append(
            nameCell,
            priceCell,
            skuCell,
            deleteCell
        );

        productList.appendChild(newRow);

    });

}

// Hämta produkterna när sidan öppnas
loadProducts();


app.delete("/api/products/:id", (req, res) => {

    const id = req.params.id;

    db.run("DELETE FROM Products WHERE ID = ?", [id], function(err) {

        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.json({ message: "Produkten har tagits bort!" });

    });

});