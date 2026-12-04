document.addEventListener(
    "DOMContentLoaded",
    () => {
        remplirPays();
       remplirCategories();

       document
.getElementById("paysfilter")
.addEventListener("change", (e) => {

    const country = e.target.value;

    if (country) {

        window.location.href =
        `recettes.html?country=${country}`;

    }

});

document
.getElementById("categorieFilter")
.addEventListener("change", (e) => {

    const category = e.target.value;

    if (category) {

        window.location.href =
        `recettes.html?category=${category}`;

    }

});


        loadCategories();

        loadCountries();

    }
);



const searchForm =
document.getElementById("searchform");

searchForm.addEventListener(
    "submit",
    (event) => {

        event.preventDefault();

        const ingredient =
        document.getElementById(
            "searchInput"
        ).value;

        if (!ingredient) {
            return;
        }

        window.location.href =
`src/recettes.html?search=${ingredient}`;
    }
);

const randomBtn =
document.getElementById(
    "randommeal"
);

randomBtn.addEventListener(
    "click",
    async () => {

        const data =
        await getRandomMeal();

        const meal =
        data.meals[0];

        window.location.href =
        `src/plat.html?id=${meal.idMeal}`;

    }
);


async function loadCategories() {

    const data =
    await getCategories();

    const container =
    document.getElementById(
        "categories"
    );

    data.categories.forEach(
        category => {

            container.innerHTML += `

                <button
                    onclick="goToCategory('${category.strCategory}')">

                    ${category.strCategory}

                </button>

            `;
        }
    );
}

function goToCategory(category) {

    window.location.href =
    `recettes.html?category=${category}`;
}




async function loadCountries() {

    const data =
    await getCountries();

    const container =
    document.getElementById(
        "pays"
    );

    data.meals.forEach(
        country => {

            container.innerHTML += `

                <button
                 onclick="goToCountry('${country.strArea}')">

                    ${country.strArea}

                </button>

            `;
        }
    );
}

function goToCountry(country) {

    window.location.href =
    `recettes.html?country=${country}`;
}

async function remplirPays() {

    const data = await getCountries();

    const select =
    document.getElementById("paysfilter");

    data.meals.forEach(country => {

        select.innerHTML += `
            <option value="${country.strArea}">
                ${country.strArea}
            </option>
        `;
    });
}

async function remplirCategories() {

    const data = await getCategories();

    const select =
    document.getElementById("categorieFilter");

    data.categories.forEach(category => {

        select.innerHTML += `
            <option value="${category.strCategory}">
                ${category.strCategory}
            </option>
        `;
    });
}
