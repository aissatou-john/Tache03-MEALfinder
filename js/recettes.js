let currentPage = 1;
const mealsPerPage = 12;
let allMeals = [];



document.addEventListener(
    "DOMContentLoaded",
    async () => {
        await loadFilters();
        const title =
    document.getElementById(
        "searchtitle"
    );
     const description = document.getElementById("searchdescription");

    document
.getElementById("paysfilter")
.addEventListener("change", e => {

    const country = e.target.value;

    if(country){

        window.location.href =
        `recettes.html?country=${country}`;

    }
});


document
.getElementById("categorieFilter")
.addEventListener("change", e => {

    const category = e.target.value;

    if(category){

        window.location.href =
        `recettes.html?category=${category}`;

    }
});



        const params =
        new URLSearchParams(
            window.location.search
        );

       

        const category =
        params.get(
            "category"
        );

        const country =
        params.get(
            "country"
        );

         const search =
params.get("search");
console.log("URL :", window.location.href);
console.log("category :", category);
console.log("country :", country);

        let data;

       if (search) {

    title.textContent =
    `Résultats pour "${search}"`;

    description.textContent =
    "Recherche globale.";

    data =
    await searchByIngredient(search);

    if (!data.meals) {

        data =
        await filterByCategory(search);

    }

    if (!data.meals) {

        data =
        await filterByArea(search);

    }

}
else if (category) {

    title.textContent =
    `Catégorie : ${category}`;

    description.textContent =
    "Recettes de cette catégorie.";

    data =
    await filterByCategory(category);

}
else if (country) {

    title.textContent =
    `Cuisine : ${country}`;

    description.textContent =
    "Recettes pour ce pays.";

    data =
    await filterByArea(country);

}

        if (!search && !category && !country) {

    document.getElementById(
        "searchtitle"
    ).textContent =
    "Toutes les recettes";

    document.getElementById(
        "searchdescription"
    ).textContent =
    "Choisissez une catégorie, un pays ou effectuez une recherche.";

    return;
}

if (!data) {
    return;
}

        allMeals = data.meals;

displayMeals();
    }
);

function displayMeals() {

    const container =
    document.getElementById(
        "recette"
    );

    container.innerHTML = "";

    if (!allMeals) {

        container.innerHTML =
        "<p>Aucune recette trouvée.</p>";

        return;
    }

    const start =
    (currentPage - 1) *
    mealsPerPage;

    const end =
    start +
    mealsPerPage;

    const meals =
    allMeals.slice(
        start,
        end
    );

    meals.forEach(meal => {

        container.innerHTML += `

<article class="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition">

    <div class="meal-image">

        <img
            src="${meal.strMealThumb}"
            alt="${meal.strMeal}"
            class="w-full h-60 object-cover"
        >

    </div>

    <div class="p-6">

        <h3 class="text-xl font-bold mb-4">
            ${meal.strMeal}
        </h3>

        <a
            href="plat.html?id=${meal.idMeal}" class="bg-orange-500 text-white px-5 py-2 rounded-lg inline-block hover:bg-orange-600">
            Voir les détails
        </a>

    </div>

</article>

`;

    });

    document.getElementById(
        "pageNumber"
    ).textContent =
    currentPage;
}

async function loadFilters() {

    try {

        const countriesData =
        await getCountries();

        console.log("PAYS :", countriesData);

        const countrySelect =
        document.getElementById("paysfilter");

        countriesData.meals.forEach(country => {

            countrySelect.innerHTML += `
                <option value="${country.strArea}">
                    ${country.strArea}
                </option>
            `;
        });

        const categoriesData =
        await getCategories();

        console.log("CATEGORIES :", categoriesData);

        const categorySelect =
        document.getElementById("categorieFilter");

        categoriesData.categories.forEach(category => {

            categorySelect.innerHTML += `
                <option value="${category.strCategory}">
                    ${category.strCategory}
                </option>
            `;
        });

    } catch(error) {

        console.error("ERREUR :", error);

    }
}

document
.getElementById(
    "previousBtn"
)
.addEventListener(
    "click",
    () => {

        if (
            currentPage > 1
        ) {

            currentPage--;

            displayMeals();
        }
    }
);

document
.getElementById(
    "nextBtn"
)
.addEventListener(
    "click",
    () => {

        if (

            currentPage *
            mealsPerPage <

            allMeals.length

        ) {

            currentPage++;

            displayMeals();
        }
    }
);