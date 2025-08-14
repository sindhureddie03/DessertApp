const desserts = {
    cake: {
        name: "Cake",
        img: "https://www.justbake.in/userfiles/jb-15.jpg",
        description: "A soft, sweet baked dessert perfect for celebrations.",
        ingredients: ["Flour", "Sugar", "Eggs", "Butter", "Baking Powder"]
    },
    gulab: {
        name: "Gulab Jamun",
        img: "https://www.deliciousmagazine.co.uk/wp-content/uploads/2019/12/gulab-jamun.jpg",
        description: "A classic Indian sweet soaked in sugar syrup.",
        ingredients: ["Milk Powder", "Flour", "Sugar", "Cardamom", "Ghee"]
    },
    icecream: {
        name: "Ice Cream",
        img: "https://www.orchidsandsweettea.com/wp-content/uploads/2024/07/Chocolate-Espresso-Ice-Cream.jpg",
        description: "A frozen treat available in many delicious flavors.",
        ingredients: ["Milk", "Sugar", "Cream","Flavoring", "Ice"]
    },
    kalakand: {
        name: "kalakand",
        img: "https://easyindiancookbook.com/wp-content/uploads/2023/12/raspberry-kalakand-3.jpg",
        description: "A rich milk-based sweet popular in Indian festivals.",
        ingredients: ["Milk", "Sugar","Cardamom", "Pistachios", "Ghee"]
    }
};

function showDessert(type, event) {
    const dessert = desserts[type]; 

    document.getElementById("dessert-img").src = dessert.img;
    document.getElementById("dessert-name").textContent = dessert.name;
    document.getElementById("dessert-description").textContent = dessert.description;

    let ingredientList = "";
    dessert.ingredients.forEach(ing => {
        ingredientList += `<li>${ing}</li>`;
    });
    document.getElementById("dessert-ingredients").innerHTML = ingredientList;

    document.getElementById("dessert-details").classList.remove("hidden");
    document.getElementById("default-message").style.display = "none";

    document.querySelectorAll(".dessert-card").forEach(card => card.classList.remove("active"));
    event.target.classList.add("active");
}

function resetSelection() {
    document.getElementById("dessert-details").classList.add("hidden");
    document.getElementById("default-message").style.display = "block";
    document.querySelectorAll(".dessert-card").forEach(card => card.classList.remove("active"));
}