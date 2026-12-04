document.addEventListener(
    "DOMContentLoaded",
    async () => {

        const params =
        new URLSearchParams(
            window.location.search
        );

        const id =
        params.get("id");

        if (!id) return;

        const data =
        await getMealById(id);

        const meal =
        data.meals[0];

        displayMeal(meal);

    }
);

function displayMeal(meal) {

    document.getElementById(
        "mealImage"
    ).src = meal.strMealThumb;

    document.getElementById(
        "nomplat"
    ).textContent = meal.strMeal;

    document.getElementById(
        "paysplat"
    ).textContent = meal.strArea;

    document.getElementById(
        "Categorieplat"
    ).textContent = meal.strCategory;

    document.getElementById(
        "instructions"
    ).textContent = meal.strInstructions;

    displayIngredients(meal);

    displayYoutube(meal);

    const favoriteBtn =
document.getElementById(
    "favoriteBtn"
);

favoriteBtn.addEventListener(
    "click",
    () => addToFavorites(meal)
);

const plannerBtn =
document.getElementById(
    "plannerBtn"
);

plannerBtn.addEventListener(
    "click",
    () => addToPlanner(meal)
);

}


function displayIngredients(meal) {

    const list =
    document.getElementById(
        "ingredientsList"
    );

    list.innerHTML = "";

    for (let i = 1; i <= 20; i++) {

        const ingredient =
        meal[`strIngredient${i}`];

        const measure =
        meal[`strMeasure${i}`];

        if (
            ingredient &&
            ingredient.trim() !== ""
        ) {

            list.innerHTML += `
                <li class="flex items-center gap-4 bg-white p-3 rounded-xl shadow">
                    <img
    src="https://www.themealdb.com/images/ingredients/${ingredient}.png"
    width="40"
    alt="${ingredient}">

    <span>

        ${ingredient}
        (${measure})

    </span>

                </li>
            `;
        }
    }
}

function addToFavorites(meal) {

    let favorites =
    JSON.parse(
        localStorage.getItem("favorites")
    ) || [];

    const alreadyExists =
    favorites.some(
        item =>
        item.idMeal === meal.idMeal
    );

    if (alreadyExists) {

        alert(
            "Cette recette est déjà dans les favoris."
        );

        return;
    }

    favorites.push(meal);

    localStorage.setItem(
        "favorites",
        JSON.stringify(favorites)
    );

    alert(
        "Recette ajoutée aux favoris !"
    );
}


function displayYoutube(meal) {

    const container =
    document.getElementById(
        "youtubeContainer"
    );

    if (!meal.strYoutube)
        return;

    const videoId =
    meal.strYoutube.split("=")[1];

    container.innerHTML = `
    
        <iframe
            width="560"
            height="315"
            src="https://www.youtube.com/embed/${videoId}"
            frameborder="0"
            allowfullscreen>
        </iframe>
        
    `;
}

function addToPlanner(meal) {

    let day =
    prompt(
        "Choisissez un jour :\nLundi\nMardi\nMercredi\nJeudi\nVendredi\nSamedi\nDimanche"
    );

    if (!day) return;

    day =
day.charAt(0).toUpperCase() +
day.slice(1).toLowerCase();

    let planner =
    JSON.parse(
        localStorage.getItem("planner")
    ) || {};

    if (!planner[day]) {

        planner[day] = [];
    }

    planner[day].push(meal);

    console.log(planner);

    localStorage.setItem(
        "planner",
        JSON.stringify(planner)
    );

    alert(
        "Recette ajoutée au planner."
    );
}
