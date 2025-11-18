function loadList() {
    let list = JSON.parse(localStorage.getItem("myList")) || [];
    const table = document.getElementById("listTable");

    list.forEach((item, index) => {
        let row = `
        <tr>
            <td>${item}</td>
            <td><button class="delete-btn" onclick="deleteItem(${index})">Delete</button></td>
        </tr>
        `;
        table.innerHTML += row;
    });
}

function deleteItem(index) {
    let list = JSON.parse(localStorage.getItem("myList"));
    list.splice(index, 1);
    localStorage.setItem("myList", JSON.stringify(list));
    location.reload();
}

function clearList() {
    localStorage.removeItem("myList");
    alert("All items cleared!");
    location.reload();
}

window.onload = loadList;
