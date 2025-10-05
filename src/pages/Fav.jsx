import React, { useContext } from "react";
import { recipecontext } from "../context/RecipeContext";
import RecipeCard from "../components/RecipeCard";


const Fav = () => {
  const favrouite = JSON.parse(localStorage.getItem("fav") || "[]");

  const renderrecipe = favrouite.map((recipe) => (
    <RecipeCard key={recipe.id} recipe={recipe} />
  ));
  return (
    <div className="flex flex-wrap ">
      {favrouite.length > 0 ? renderrecipe : "No favrouite recipe found!"}
    </div>
  );
};

export default Fav;
