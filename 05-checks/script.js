import http from 'k6/http';
import { check, sleep } from 'k6';
import { BASE_URL, login, pizzaHeaders } from '../lib/quickpizza.js';

/**
 * 05 — Checks
 */
export const options = {
  vus: 2,
  duration: '20s',
};

export function setup() {
  return { token: login() };
}

export default function (data) {
  const res = http.post(
    `${BASE_URL}/api/pizza`,
    JSON.stringify({
      maxCaloriesPerSlice: 700,
      mustBeVegetarian: true,
      excludedIngredients: ['anchovies'],
      excludedTools: [],
      maxNumberOfToppings: 4,
      minNumberOfToppings: 2,
    }),
    { headers: pizzaHeaders(data.token, __VU) }
  );

  check(res, {
    'status is 200': (r) => r.status === 200,
    'has pizza name': (r) => typeof r.json('pizza.name') === 'string',
    'has ingredients': (r) =>
      Array.isArray(r.json('pizza.ingredients')) &&
      r.json('pizza.ingredients').length > 0,
    'calories is number': (r) => typeof r.json('calories') === 'number',
    'marked vegetarian': (r) => r.json('vegetarian') === true,
  });

  sleep(1);
}
