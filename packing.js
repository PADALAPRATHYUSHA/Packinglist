const data = {
    summer: {
        men: ["🩳 Shorts", "👕 T-Shirts", "😎 Sunglasses", "🧢 Cap", "🩴 Flip Flops",
              "🧴 Sunscreen", "🥤 Water Bottle", "🧻 Towel", "👟 Shoes", "🧼 Soap"],
        women: ["👗 Dresses", "😎 Sunglasses", "🧴 Sunscreen", "🩴 Sandals", "🎀 Hairband",
                "👜 Handbag", "🧢 Cap", "💄 Lip Balm", "👟 Shoes", "🧼 Soap"],
        child: ["🩳 Shorts", "🧢 Cap", "🧴 Sunscreen", "🧸 Toy", "🥤 Bottle",
                "🧦 Socks", "👕 Shirts", "👟 Shoes", "🍪 Snacks", "🧼 Soap"]
    },

    winter: {
        men: ["🧥 Jacket", "🧤 Gloves", "🧣 Scarf", "👢 Boots", "🧦 Wool Socks",
              "🧴 Moisturizer", "👕 Sweaters", "🧢 Wool Cap", "🧼 Soap", "🥤 Flask"],
        women: ["🧥 Coat", "🧤 Gloves", "🧣 Scarf", "👢 Boots", "🧦 Warm Socks",
                "💄 Lip Balm", "🧴 Moisturizer", "👗 Sweaters", "🧢 Cap", "🧼 Soap"],
        child: ["🧥 Jacket", "🧤 Mittens", "🧣 Scarf", "👢 Boots", "🧦 Socks",
                "🧸 Toy", "🍪 Snacks", "🧦 Gloves", "👕 Sweaters", "🧼 Soap"]
    },

    rainy: {
        men: ["☔ Umbrella", "🧥 Raincoat", "👟 Waterproof Shoes", "🧦 Socks",
              "🧴 Sanitizer", "📦 Plastic Bags", "🧢 Cap", "👖 Pants", "👕 Shirts", "🧼 Soap"],
        women: ["☔ Umbrella", "🧥 Raincoat", "👢 Waterproof Boots", "👜 Handbag Cover",
                "🧦 Socks", "💄 Lip Balm", "🧴 Sanitizer", "👕 Tops", "👖 Bottoms", "🧼 Soap"],
        child: ["☔ Umbrella", "🧥 Raincoat", "👟 Waterproof Shoes", "🧸 Toy",
                "🍪 Snacks", "🧴 Sanitizer", "🧦 Socks", "👕 Shirts", "👖 Pants", "🧼 Soap"]
    }
};

function showSeason(type) {
    const container = document.getElementById("season-container");
    container.innerHTML = "";

    for (let group in data[type]) {
        let box = `
        <div class="table-box">
            <h2>${group.toUpperCase()}</h2>
            <table>
                <tr><th>Item</th><th>Select</th></tr>
        `;

        data[type][group].forEach(item => {
            box += `
            <tr>
                <td>${item}</td>
                <td><input type="checkbox" onchange="saveItem('${item}')"></td>
            </tr>`;
        });

        box += "</table></div>";
        container.innerHTML += box;
    }
}

function addCustomItem() {
    const item = document.getElementById("customItem").value;
    if (item.trim() === "") return;

    let list = JSON.parse(localStorage.getItem("myList")) || [];
    list.push("⭐ " + item);
    localStorage.setItem("myList", JSON.stringify(list));
    alert("Item added!");
}

function saveItem(item) {
    let list = JSON.parse(localStorage.getItem("myList")) || [];
    if (!list.includes(item)) list.push(item);
    localStorage.setItem("myList", JSON.stringify(list));
}
