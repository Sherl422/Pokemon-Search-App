import React, { useState } from 'react'

export const Buttonclick = () => {
    const[name,setname] = useState("");
    const [image, setImage] = useState("");

  const fetchPokemon = async () => {
    const response = await fetch(
      `https://pokeapi.co/api/v2/pokemon/${name.toLowerCase()}`
    );
    const data = await response.json();
    setImage(data.sprites.front_default);
  };
  return (
    <div>
  <h1>Search Pokemon Image</h1>

  <input
    type="text"
    placeholder="Search Your Pokemon"
    value={name}
    onChange={(e) => setname(e.target.value)}
  />

  <button onClick={fetchPokemon}>Search</button>

  <div>
    {image && <img src={image} alt="pokemon" />}
  </div>
</div>

  )
}


