import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { recipecontext } from "../context/RecipeContext";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const SingleRecipe = () => {
  const navigate = useNavigate();
  const params = useParams();
  const { data, setdata } = useContext(recipecontext);
  const recipe = data.find((recipe) => params.id == recipe.id);
  const { register, handleSubmit, reset } = useForm({
    defaultValues: {
      title: recipe?.title,
      chef: recipe?.chef,
      image: recipe?.image,
      inst: recipe?.inst,
      desc: recipe?.desc,
      ingr: recipe?.ingr,
    },
  });

  const UpdateHandler = (recipe) => {
    const index = data.findIndex((recipe) => params.id == recipe.id);
    const copydata = [...data];
    copydata[index] = { ...copydata[index], ...recipe };
    setdata(copydata);
    localStorage.setItem("recipes", JSON.stringify(copydata));
    toast.success("Recipe Updated");
  };

  const DeleteHandler = () => {
    const filterdata = data.filter((r) => r.id != params.id);
    setdata(filterdata);
    localStorage.setItem("recipes", JSON.stringify(filterdata));
    toast.success("Recipe deleted!");
    navigate("/recipes");

    const deletefav = favrouite.filter((f) => f.id != recipe?.id);
    setfavrouite(deletefav);
    localStorage.setItem("fav", JSON.stringify(deletefav));
  };

  

  const [favrouite, setfavrouite] = useState(
    JSON.parse(localStorage.getItem("fav")) || []
  );

  const FavHandler = () => {
    let copyfav = [...favrouite];
    copyfav.push(recipe);
    setfavrouite(copyfav);
    localStorage.setItem("fav", JSON.stringify(copyfav));
  };
  const UnFavHandler = () => {
    const filterfav = favrouite.filter((f) => f.id != recipe?.id);
    setfavrouite(filterfav);
    localStorage.setItem("fav", JSON.stringify(filterfav));
  };

  return recipe ? (
    <div className="w-full flex">
      <div className=" relative left w-1/2 p-10">
        {favrouite.find((f) => f.id == recipe?.id) ? (
          <i
            onClick={UnFavHandler}
            className="right-[5%] absolute text-3xl text-red-400 ri-heart-fill"
          ></i>
        ) : (
          <i
            onClick={FavHandler}
            className="right-[5%] absolute text-3xl text-red-400 ri-heart-line"
          ></i>
        )}

        <h1 className="text-5xl font-black">{recipe.title}</h1>
        <img className="h-[20vh]" src={recipe.image} alt="" />
        <h1>{recipe.chef}</h1>
        <p>{recipe.desc}</p>
      </div>

      <form className="w-1/2 p-2" onSubmit={handleSubmit(UpdateHandler)}>
        <input
          className="border-b outline-0 p-2 block"
          {...register("image")}
          type="url"
          placeholder="Enter image url"
        />
        
        <input
          className="border-b outline-0 p-2 block"
          {...register("title")}
          type="text"
          placeholder="Recipe Title"
        />
        <input
          className="border-b outline-0 p-2 block"
          {...register("chef")}
          type="text"
          placeholder="Chef name"
        />

        <textarea
          className="border-b outline-0 p-2 block"
          {...register("desc")}
          placeholder="Enter description..."
        ></textarea>

        <textarea
          className="border-b outline-0 p-2 block"
          {...register("ingr")}
          placeholder="Write ingredients seperated by comma"
        ></textarea>

        <textarea
          className="border-b outline-0 p-2 block"
          {...register("inst")}
          placeholder="Write instructions seperated by comma"
        ></textarea>

        <select
          className="border-b outline-0 p-2 block"
          {...register("category")}
        >
          <option value="breakfast">Breakfast</option>
          <option value="lunch">Lunch</option>
          <option value="supper">Supper</option>
          <option value="dinner">Dinner</option>
        </select>

        <button className="mt-5 block bg-blue-900 px-4 py-2 rounded">
          Update Recipe
        </button>
        <button
          onClick={DeleteHandler}
          className="mt-5 block bg-red-900 px-4 py-2 rounded"
        >
          Delete Recipe
        </button>
      </form>
    </div>
  ) : (
    "Loading..."
  );
};

export default SingleRecipe;
