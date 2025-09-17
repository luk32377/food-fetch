
const tt = document.getElementById("recipeTitle");
const pp = document.getElementById("recipeData");
const ii = document.getElementById("recipeIm");
const ri = document.getElementById("recIng");

async function GrabData() {
    let resstr = "";
    let dd = await fetch("https://www.themealdb.com/api/json/v1/1/random.php").then(res => res.json());
    tt.innerHTML = dd["meals"][0]["strMeal"];
    resstr += "\n";
    resstr += dd["meals"][0]["strInstructions"];
    pp.innerHTML = resstr; 

    let ingredients = [];

    for (let i = 0; i < 50; i++) {
        if (dd["meals"][0]["strIngredient" + i]) {
            ingredients.push(dd["meals"][0]["strIngredient" + i]);
        }
    }

    let ing = "Ingredients: <br>";

    for (let i = 0; i < ingredients.length; i++) {
        ing +=  i + ": " +  ingredients[i] + "<br>";
    }

    ri.innerHTML = ing;

    ii.src = dd["meals"][0]["strMealThumb"];
}

GrabData();