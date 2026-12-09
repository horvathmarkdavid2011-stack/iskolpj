
const lista = document.getElementById("jateklista");

if (!lista) {
    console.error("Nem található a jateklista elem!");
} else if (typeof games === "undefined") {
    console.error("A games tömb nem található! Ellenőrizd a games.js betöltését.");
} else {

    games.forEach(game => {

        const link = document.createElement("a");

        link.href = `game_view.html?name=${encodeURIComponent(slugify(game.name))}`;
        link.className = "game";

        const wrapper = document.createElement("div");

        const kep = document.createElement("div");
        kep.className = "kep";

        if (game.image) {
            const img = document.createElement("img");
            img.src = game.image;
            img.alt = game.name;
            kep.appendChild(img);
        }

        const title = document.createElement("h1");
        title.textContent = game.name;

        const price = document.createElement("p");
        price.textContent = Number(game.price) > 0
            ? Number(game.price).toLocaleString("hu-HU") + " Ft"
            : "Free";

        wrapper.append(kep, title, price);
        link.appendChild(wrapper);
        lista.appendChild(link);

    });

}
