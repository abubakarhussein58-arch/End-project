
const API_URL = "https://www.themealdb.com/api/json/v1/1/search.php?s=";

const btnSearch = document.getElementById("btnSearch");
const searchInput = document.getElementById("search");
const resultsDiv = document.getElementById("results");


async function searchMeals() {
    const query = searchInput.value.trim();
    if (!query) return;

    try {
        const response = await fetch(API_URL + query);
        const data = await response.json();
        const meals = data.meals;

        resultsDiv.innerHTML = "";

        if (!meals) {
            resultsDiv.textContent = "Ingen måltid hittad.";
            return;
        }

        meals.forEach(meal => {
            const div = document.createElement("div");
            div.className = "meal";
            div.innerHTML = `
        <h3>${meal.strMeal}</h3>
        <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
        <p>Kategori: ${meal.strCategory}</p>
        <p>Region: ${meal.strArea}</p>
      `;
            resultsDiv.appendChild(div);
        });

    } catch (error) {
        resultsDiv.textContent = "Fel vid hämtning av data.";
        console.error(error);
    }
}


btnSearch.addEventListener("click", searchMeals);


searchInput.addEventListener("keypress", e => {
    if (e.key === "Enter") searchMeals();
});
