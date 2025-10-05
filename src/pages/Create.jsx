import { nanoid } from "nanoid";
import React, { useContext } from "react";
import { useForm } from "react-hook-form";
import { recipecontext } from "../context/RecipeContext";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const Create = () => {
  const navigate = useNavigate();
  const { register, handleSubmit, reset } = useForm();

  const { data, setdata } = useContext(recipecontext);
  const SubmitHandler = (recipe) => {
    recipe.id = nanoid();
    const copydata = [...data];
    copydata.push(recipe);
    setdata(copydata);

    localStorage.setItem("recipes", JSON.stringify(copydata));

    toast.success("New recipe created!");
    // setdata([...data,recipe])
    reset();
    navigate("/recipes");
  };
  return (
    <div className="flex gap-10 m-5">
      <div>
        <form onSubmit={handleSubmit(SubmitHandler)}>
          <input
            className="border-b outline-0 p-2 block mb-1"
            {...register("image")}
            type="url"
            placeholder="Enter image url"
          />
          <input
            className="border-b outline-0 p-2 block mb-1"
            {...register("title")}
            type="text"
            placeholder="Recipe Title"
          />
          <input
            className="border-b outline-0 p-2 block mb-1"
            {...register("chef")}
            type="text"
            placeholder="Chef Name"
          />

          <textarea
            className="border-b outline-0 p-2 block mb-1"
            {...register("desc")}
            placeholder="Enter Description..."
          ></textarea>

          <textarea
            className="border-b outline-0 p-2 block mb-1"
            {...register("ingr")}
            placeholder="Write ingredients seperated by comma"
          ></textarea>

          <textarea
            className="border-b outline-0 p-2 block mb-1"
            {...register("inst")}
            placeholder="Write instructions seperated by comma"
          ></textarea>

          <select
            className="border-b outline-0 p-2 block"
            {...register("category")}
          >
            <option className="text-black" value="breakfast">
              Breakfast
            </option>
            <option className="text-black" value="lunch">
              Lunch
            </option>
            <option className="text-black" value="supper">
              Supper
            </option>
            <option className="text-black" value="dinner">
              Dinner
            </option>
          </select>

          <button className="mt-5 block bg-gray-900 px-4 py-2 rounded mb-3">
            Save Recipe
          </button>
        </form>
      </div>

      <div>
        <img src="https://i.pinimg.com/originals/8b/b3/87/8bb387ee878eddeb23baea344d4e13af.gif" className="w-300 h-full object-cover rounded" alt="" />
      </div>
    </div>
  );
};

export default Create;
