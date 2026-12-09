const lista = document.getElementById("jateklista");

games.forEach(game => {
    lista.innerHTML += `
    <a href="game_view.html?name=${slugify(game.name)}" class="game">
        <div>
            <div class="kep">
                ${game.image ? `<img src="${game.image}" alt="${game.name}">` : ""}
            </div>
            <h1>${game.name}</h1>
            <p>${game.price > 0 ? Number(game.price).toLocaleString("hu-HU") + "Ft" : "Free"}</p>
        </div>
    </a>
`;
});
