import http from 'k6/http';
import { sleep } from 'k6';
import { BASE_URL, login, pizzaHeaders } from '../lib/quickpizza.js';

/**
 * 07b — Spike ringan
 */
export const options = {
  stages: [
    { duration: '10s', target: 2 },
    { duration: '10s', target: 10 },
    { duration: '20s', target: 10 },
    { duration: '10s', target: 2 },
    { duration: '10s', target: 0 },
  ],
};

export function setup() {
  return { token: login() };
}

export default function (data) {
  http.post(
    `${BASE_URL}/api/pizza`,
    JSON.stringify({
      maxCaloriesPerSlice: 500,
      mustBeVegetarian: false,
      excludedIngredients: [],
      excludedTools: [],
      maxNumberOfToppings: 4,
      minNumberOfToppings: 2,
    }),
    { headers: pizzaHeaders(data.token, __VU) }
  );
  sleep(0.5);
}
