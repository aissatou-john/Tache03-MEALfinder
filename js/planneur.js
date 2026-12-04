document.addEventListener(
    "DOMContentLoaded",
    () => {

        afficherPlanner();

        gestionBoutons();

    }
);
function afficherPlanner() {

    const container =
    document.getElementById(
        "plannerContainer"
    );

    container.innerHTML = "";

    const planner =
    JSON.parse(
        localStorage.getItem(
            "planner"
        )
    ) || {};

    const jours = [
        "Lundi",
        "Mardi",
        "Mercredi",
        "Jeudi",
        "Vendredi",
        "Samedi",
        "Dimanche"
    ];

    jours.forEach(jour => {

        const repas =
        planner[jour] || [];

        container.innerHTML += `

            <section>

              <div class="bg-white rounded-2xl shadow-lg p-6">

    <h3
    class="text-2xl font-bold text-orange-500 mb-4">

        ${jour}

    </h3>

    <div>

        ${
            repas.length === 0
            ? `<p class="text-gray-500">
                    Aucun repas
               </p>`
            : repas.map(meal => `

                <div class="mb-3 p-3 bg-orange-50 rounded-lg">

                    ${meal.strMeal}

                </div>

            `).join("")
        }

    </div>

</div>

            </section>

        `;
    });
}

function genererListeCourses() {

    const planner =
    JSON.parse(
        localStorage.getItem(
            "planner"
        )
    ) || {};

    const shoppingList =
    document.getElementById(
        "shoppingList"
    );

    shoppingList.innerHTML = "";

    Object.values(planner)
        .flat()
        .forEach(meal => {

            for (
                let i = 1;
                i <= 20;
                i++
            ) {

                const ingredient =
                meal[`strIngredient${i}`];

                if (
                    ingredient &&
                    ingredient.trim() !== ""
                ) {

                    shoppingList.innerHTML += `
                        <li>
                            ${ingredient}
                        </li>
                    `;
                }
            }
        });
}

function gestionBoutons() {

    document
    .getElementById(
        "generateShoppingList"
    )
    .addEventListener(
        "click",
        genererListeCourses
    );

    document
    .getElementById(
        "viderPlanner"
    )
    .addEventListener(
        "click",
        () => {

            localStorage.removeItem(
                "planner"
            );

            afficherPlanner();

            document
            .getElementById(
                "shoppingList"
            )
            .innerHTML = "";

        }
    );
}