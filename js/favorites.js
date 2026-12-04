document.addEventListener(
    "DOMContentLoaded",
    loadFavorites
);

function loadFavorites() {

    const favorites =
    JSON.parse(
        localStorage.getItem("favorites")
    ) || [];

    document.getElementById(
        "favoritesCount"
    ).textContent =
    favorites.length;

    displayFavorites(
        favorites
    );
}

function displayFavorites(
    favorites
) {

    const container =
    document.getElementById(
        "favorisconteneur"
    );

    container.innerHTML = "";

    if (favorites.length === 0) {

        container.innerHTML = `

<div class="col-span-3 text-center">

    <h3
    class="text-3xl font-bold mb-4">
        Aucun favori enregistré
    </h3>

    <p class="text-gray-600">
        Commencez à explorer les recettes.
    </p>

</div>

`;

        return;
    }

    favorites.forEach(meal => {

        container.innerHTML += `

            <article class="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition">

            
                <img
                    src="${meal.strMealThumb}"
                    alt="${meal.strMeal}"
                    width="200"
                    class="w-full h-60 object-cover"
                >
                
            <div class="p-6">
                <h3 class="text-2xl font-bold mb-4">
                    ${meal.strMeal}
                </h3>
                <div class="flex gap-3">

                <a href="plat.html?id=${meal.idMeal}" class="bg-orange-500 text-white px-4 py-2 rounded-lg">
                    Voir la recette
                </a>

                <button
                    onclick="removeFavorite('${meal.idMeal}')" class="bg-red-500 text-white px-4 py-2 rounded-lg">

                    Supprimer

                </button>
                </div>
            </div>

            </article>

        `;
    });
}

function removeFavorite(id) {

    let favorites =
    JSON.parse(
        localStorage.getItem("favorites")
    ) || [];

    favorites =
    favorites.filter(
        meal =>
        meal.idMeal !== id
    );

    localStorage.setItem(
        "favorites",
        JSON.stringify(favorites)
    );

    loadFavorites();
}



document.addEventListener(
    "DOMContentLoaded",
    () => {

        loadFavorites();

        const removeAllBtn =
        document.getElementById(
            "removeAllFavorites"
        );

        removeAllBtn.addEventListener(
            "click",
            () => {

                localStorage.removeItem(
                    "favorites"
                );

                loadFavorites();

            }
        );

    }
);