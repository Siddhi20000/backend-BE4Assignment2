const express= require("express");
const app= express();
const cors = require("cors");

const {initializeDatabase}= require("./db/db.connect");
const Recipe= require("./models/recipe.models");

app.use(cors());
app.use(express.json());
initializeDatabase();

async function createRecipes(newRecipe){
    try{
        const recipeData= new Recipe(newRecipe);
        const saveRecipe= await recipeData.save();
        return saveRecipe;
    }
    catch(error){
        throw error;
    }
}

app.post("/recipes", async(req,res)=>{
    try{
        const recipeNew= await createRecipes(req.body);
        res.status(201).json({message: "Recipe added successfully", recipe: recipeNew})
    }
    catch(error){
        res.status(500).json({error: "recipe cannot be added"});
    }
});

async function readAllRecipes() {
    try{
        const allRecipes= await Recipe.find();
        return allRecipes;
    }
    catch(error){
        throw error;
    }
}

app.get("/recipes", async(req,res)=>{
    try{
        const allRecipes= await readAllRecipes();
        if(allRecipes){
            res.json(allRecipes);
        }
        else{
            res.status(404).json({error: " recipe not found"});
        }   
    }
    catch(error){
        res.status(500).json({error: "recipes dont exist"});
    }
});

async function getRecipeByTitle(recipeTitle) {
    try{
        const recipeDataWithTitle= await Recipe.findOne({title: recipeTitle});
        return recipeDataWithTitle;
    }
    catch(error){
        throw error;
    }
}

app.get("/recipes/title/:title", async(req,res)=>{
    try{
        const recipeWithTitle= await getRecipeByTitle(req.params.title);
        if(recipeWithTitle){
            res.json(recipeWithTitle);
        }
        else{
            res.json(404).json({error: "recipe not found"});
        }
    }
    catch(error){
        res.status(500).json({error: "recipes does not exist"});
    }
});

async function getRecipesByAuthor(author) {
    try{
        const recipesByAuthor= await Recipe.find({author: author});
        return recipesByAuthor;
    }
    catch(error){
        throw error;
    }
}

app.get("/recipes/author/:author", async(req,res)=>{
    try{
        const recipesFinal= await getRecipesByAuthor(req.params.author);
        if(recipesFinal){
            res.send(recipesFinal);
        }
        else{
            res.send(404).json({error: "recipes not found"});
        }
    }
    catch(error){
        res.send(500).json({error: "recipes dont exist"});
    }
});

async function getRecipesWithEasyLevel() {
    try{
        const recipesWithEasyLevel= Recipe.find({difficulty: "Easy"});
        return recipesWithEasyLevel;
    }
    catch(error){
        throw error;
    }
}

app.get("/recipes/level/:difficulty", async(req,res)=>{
    try{
        const recipeWithLevel= await getRecipesWithEasyLevel(req.params.difficulty);
        if(recipeWithLevel){
            res.send(recipeWithLevel);
        }
        else{
            res.send(404).json({error: "recipes not found"});
        }
    }
    catch(error){
        res.send(500).json({error: "recipes dont exist"});
    }
});

async function updateRecipesById(id, dataToUpdate) {
    try{
        const updatedRecipe= await Recipe.findByIdAndUpdate(id, dataToUpdate, {new: true});
        return updatedRecipe;
    }
    catch(error){
        throw error;
    }
}

app.post("/recipes/difficulty/:id", async(req,res)=>{
    try{
        const updatedData= await updateRecipesById(req.params.id, req.body);
        if(updatedData){
            res.status(200).json({message: "recipe updated successfully"});
        }
        else{
            res.status(404).json({message: "recipe not found"});
        }
    }
    catch(error){
        res.status(200).json({message: "recipe does not exist"});
    }
});

async function updateRecipeByTitle(title, dataToUpdate) {
    try{
        const updatedData= await Recipe.findOneAndUpdate({title: title}, dataToUpdate, {new: true});
        return updatedData;
    }
    catch(error){
        throw error;
    }
}

app.post("/recipes/preptimeCooktime/:title", async(req,res)=>{
    try{
        const updatedRecipeData= await updateRecipeByTitle(req.params.title, req.body);
        if(updatedRecipeData){
            res.status(200).json({message: "recipe updated successfully"});
        }
        else{
            res.status(404).json({error: "recipe not found"});
        }
    }
    catch(error){
        res.status(500).json({error: "recipe dont exist"});
    }
})

async function getRecipeByIdAndDelete(id) {
    try{
        const recipeData= Recipe.findByIdAndDelete(id);
        return recipeData;
    }
    catch(error){
        throw error;
    }
}

app.delete("/recipes/delete/:id", async(req,res)=>{
    try{
        const recipe= await getRecipeByIdAndDelete(req.params.id);
        if(recipe){
            res.status(200).json({message: "recipe deleted successfully"});
        }
        else{
            res.status(404).json({error: "recipe not found"});
        }
    }
    catch(error){
        res.status(500).json({error: "recipe dont exist"});
    }
});

const PORT= process.env.PORT

app.listen(PORT, ()=>{
    console.log(`Server is runing on port ${PORT}`);
});



//BE4_Assignment2 -- completed

// installed "npm init -y" which makes our project nodejs project.
// installed "npm install mongoose" mongoose library to make data models.
// created instance for mongoose Schema and defined its properties properly.
// created model to the schema and exported it properly.

// created "db.connect.js" file in db folder.
// initialized mongoose library.
// created mongoUri to get connection string.
// connected mongoose with mongoUri using asynchronous function.
// created and installed env file successfully.

// createRecipes(newRecipe) - the function is the logic for creating and saving a new Recipe into MongoDB.
// A new Recipe instance is created from the newRecipe object.
// The instance is saved to MongoDB using .save().
// The saved Recipe document (with _id) is returned.

// POST req /recpies
// a POST request sent with recipe details in the body using postman.
// Server calls createRecipes(req.body) to save the recipes.
// If successful, responds with 201 Created and saved recipes data.
// If failure, responds with 500 Internal Server Error.

// readAllRecipes() - this function gives the database logic for fetching all Recipe documents.
// Recipe.find() → fetches all documents from the Recipes collection.
// Returns the array of Recipes.

// Get Recipe by Title
// GET "/recipes/title/:title"
// Fetch a single recipe by its title.
// Returns 404 if the recipe is not found.

// Get Recipe by author
// GET "/recipes/author/:author"
// Fetch a recipe by a given author.
// Returns 404 if no recipes found.

// Get Recipe of difficulty level easy
// GET "/recipes/level/:difficulty"
// Fetch all recipes that belong to easy level.
// Returns 404 if no recipes found.

// Update Recipe difficulty level by finding recipe from database by id.
// UPDATE "/recipes/difficulty/:id"
// recipe id (mongoDB id of that recipe) is passed as url parameter and raw data typed in body with json format.
// server receieves the recipe id from request params and raw data from req body.
// calls Recipe.findByIdAndUpdate(id, dataToUpdate, {new:true}) to update recipe difficulty level from database.
// returns success response if updated.

// UPDATE "/recipes/preptimeCooktime/:title"
// recipe title (mongoDB title of that recipe) is passed as url parameter and raw data typed in body with json format.
// server receieves the recipe title from request params and raw data from req body.
// calls Recipe.findOneAndUpdate({title: title}, dataToUpdate, {new: true}); to update recipe prepTime and cookTime from database.
// returns success response if updated.


// DELETE "/recipes/delete/:id"
// recipe id (mongoDB id of that recipe) is passed as url parameter.
// server receieves the recipe id from request params.
// calls Recipe.findByIdAndDelete(id) to delete recipe data of that recipe id in database.
// returns success response if deleted.



