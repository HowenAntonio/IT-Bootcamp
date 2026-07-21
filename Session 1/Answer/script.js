addItem = () => {
    // Hide the "Add Item" button to prevent multiple clicks
    const addItemButton = document.getElementById("add-item-button");
    addItemButton.style.display = "none";

    const cancelAddButton = document.getElementById("cancel-add-button");
    cancelAddButton.style.display = "inline-block";

    // Show the new field for adding items
    const fieldContainer = document.getElementById("field-container");
    fieldContainer.style.display = "table-row";

    // Add event listener to the "Add" button
    const addButton = fieldContainer.querySelector("button");

    // Remove any existing event listeners to prevent multiple triggers
    // addButton.replaceWith(addButton.cloneNode(true));
    // const newAddButton = fieldContainer.querySelector("button");
}

// Hide the new field when cancel button is clicked

cancelAddItem = () => {
    const fieldContainer = document.getElementById("field-container");
    fieldContainer.style.display = "none";

    // Show the "Add Item" button again
    const addItemButton = document.getElementById("add-item-button");
    addItemButton.style.display = "inline-block";

    // Hide the "Cancel" button
    const cancelAddButton = document.getElementById("cancel-add-button");
    cancelAddButton.style.display = "none";
}

insertItem = () => {
    const shoppingList = document.getElementById("shopping-list");

    const itemInput = document.getElementById("item-input");
    const itemName = itemInput.value.trim();

    if (itemName) {
        // Create a new row for the shopping list
        const newRow = document.createElement("tr");
        newRow.innerHTML = `
            <td></td>
            <td>${itemName}</td>
            <td><button onclick="deleteItem(this)">Delete</button></td>
        `;
        shoppingList.appendChild(newRow);
        updateNumbering();

        // Clear the input field and hide the add item field
        itemInput.value = "";
        const fieldContainer = document.getElementById("field-container");
        fieldContainer.style.display = "none";

        // Show the "Add Item" button again
        const addItemButton = document.getElementById("add-item-button");
        addItemButton.style.display = "inline-block";

        // Hide the "Cancel" button
        const cancelAddButton = document.getElementById("cancel-add-button");
        cancelAddButton.style.display = "none";
    }
}

deleteItem = (button) => {
    const row = button.parentElement.parentElement;
    row.remove();
    updateNumbering();
}

updateNumbering = () => {
    const rows = document.querySelectorAll("#shopping-list tr");

    let no = 1;
    rows.forEach(row => {
        if (row.id === "field-container") {
            return; // Skip the field container row
        }
        row.cells[0].textContent = no++;
    });
}