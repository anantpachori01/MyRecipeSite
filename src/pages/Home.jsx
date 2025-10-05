import React, { useEffect, useState } from 'react'
import axios from '../utils/axios'
const Home = () => {
  const [dish, setdish] = useState(null);
  const [loading, setloading] = useState(false)
  const getdish = async () => {
    try {
      const response = await fetch("https://www.themealdb.com/api/json/v1/1/random.php")
      const data = await response.json();
      setdish(data.meals[0]);
      // const response = await axios.get("/product")
      // const strdata = await fetch("https://fakestoreapi.com/product")
      // const jsondata = await strdata.json();
    } catch (error) {
      console.log(error);
      setloading(false);
    }
  } 

  useEffect(() => {
    getdish();
    
  },[])
  return (
    <div className='flex flex-col items-center justify-center p-5 '>
      <h1 className='text-3xl font-bold mb-2'>Welcome to My Recipe Site</h1>
      <p className='text-gray-400 mb-4 text-center'>Discover a delicios new recipe every time you visit!</p>
      {loading ? (<p>Loading...</p>): dish ? (<div className='shadow-lg rounded-xl shadow-lg w-full max-w-sm p-4 text-center'>
        <img src={dish.strMealThumb} alt={dish.strMeal} className='rounded-lg mb-3 w-full object-cover h-72 '/>
        <h2 className='text-2xl font-semibold'>{dish.strMeal}</h2>
        <p className='mb-1'>
          <strong>Category:</strong> {dish.strCategory}
        </p>
        <p className='mb-3'>
          <strong>Origin:</strong> {dish.strArea}
        </p>
        <p className='text-sm mb-3'>{dish.strInstructions.slice(0,120)}...</p>

      </div>):(<p className='text-tomato'>Loading..</p>)}
      {/* <button onClick={getproduct}>Get Products</button> */}
    </div>
  )
}

export default Home