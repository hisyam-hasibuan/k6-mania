import http from 'k6/http';
import { sleep } from 'k6';
import { BASE_URL, login, pizzaHeaders } from '../lib/quickpizza.js';

/**
 * 08 — Think time realistis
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
  sleep(Math.random() * 2 + 1);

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
  sleep(Math.random() * 1 + 0.5);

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
