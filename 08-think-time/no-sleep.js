import http from 'k6/http';
import { BASE_URL, login, pizzaHeaders } from '../lib/quickpizza.js';

/**
 * 08b — Tanpa sleep (perbandingan)
 */
export const options = {
  vus: 5,
  duration: '30s',
};

export function setup() {
  return { token: login() };
}

function recommend(token, restrictions, userId) {
  return http.post(`${BASE_URL}/api/pizza`, JSON.stringify(restrictions), {
    headers: pizzaHeaders(token, userId),
  });
}

export default function (data) {
  recommend(
    data.token,
    {
      maxCaloriesPerSlice: 500,
      mustBeVegetarian: false,
      excludedIngredients: [],
      excludedTools: [],
      maxNumberOfToppings: 5,
      minNumberOfToppings: 2,
    },
    __VU
  );

  recommend(
    data.token,
    {
      maxCaloriesPerSlice: 700,
      mustBeVegetarian: true,
      excludedIngredients: ['bacon'],
      excludedTools: [],
      maxNumberOfToppings: 4,
      minNumberOfToppings: 2,
    },
    __VU
  );

  recommend(
    data.token,
    {
      maxCaloriesPerSlice: 400,
      mustBeVegetarian: true,
      excludedIngredients: ['pepperoni'],
      excludedTools: ['knife'],
      maxNumberOfToppings: 3,
      minNumberOfToppings: 2,
    },
    __VU
  );
}
