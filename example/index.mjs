import { sendResponse } from "./responses/index.mjs";

const pokemons = [
  { name: "Charmander", type: "Fire" },
  { name: "Bulbasaur", type: "Grass" },
  { name: "Squirtle", type: "Water" },
];

export const handler = async (event) => {
  console.log("EVENT: ", event);
  const route = event.requestContext.http.path;

  // Samma som return sendResponse()
  // const response = sendResponse(200, pokemons);
  // return response;

  return sendResponse(200, route);
  //return sendResponse(200, pokemons);
};
