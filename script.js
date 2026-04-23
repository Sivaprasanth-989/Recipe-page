let recipeHead = document.getElementById("recipe-head");

let recipeObj = {
    title: "Tomato Pasta",
    imgSrc: "https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/recipe-img.png",
    ingredients: ["Pasta", "Oil", "Onions", "Salt", "Tomato Pasta Sauce", "Cheese"]
};
// title
recipeHead.append(recipeObj.title);

// image
let recipeImg = document.getElementById("recipe-img");
recipeImg.src = recipeObj.imgSrc;

// add ingredients
let ingredientsList = document.getElementById("Ingredients-list");
for (let item of recipeObj.ingredients) {
    let li = document.createElement("li");
    li.textContent = item;
    li.classList.add("ingredients-list")
    ingredientsList.appendChild(li);
}