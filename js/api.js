
async function searchByIngredient(ingredient) {
    const response = await fetch(
        `${BASE_URL}/filter.php?i=${ingredient}`
    );

    return await response.json();
}

async function getMealById(id) {
    const response = await fetch(
        `${BASE_URL}/lookup.php?i=${id}`
    );

    return await response.json();
}

async function getRandomMeal() {
    const response = await fetch(
        `${BASE_URL}/random.php`
    );

    return await response.json();
}

async function getCategories() {
    const response = await fetch(
        `${BASE_URL}/categories.php`
    );

    return await response.json();
}

async function getCountries() {
    const response = await fetch(
        `${BASE_URL}/list.php?a=list`
    );

    return await response.json();
}

async function filterByCategory(category) {
    const response = await fetch(
        `${BASE_URL}/filter.php?c=${category}`
    );

    return await response.json();
}

async function filterByArea(area) {
    const response = await fetch(
        `${BASE_URL}/filter.php?a=${area}`
    );

    return await response.json();
}
