import http from 'k6/http';
import { sleep } from 'k6';
import { BASE_URL, login, pizzaHeaders, bearerHeaders } from '../lib/quickpizza.js';

/**
 * 04 — HTTP Requests
 */
export const options = {
  vus: 1,
  duration: '15s',
};

export function setup() {
  return { token: login() };
}

export default function (data) {
  const classicRes = http.post(
    `${BASE_URL}/api/pizza`,
    JSON.stringify({
      maxCaloriesPerSlice: 500,
      mustBeVegetarian: false,
      excludedIngredients: ['pepperoni'],
      excludedTools: ['knife'],
      maxNumberOfToppings: 6,
      minNumberOfToppings: 2,
    }),
    {
      headers: pizzaHeaders(data.token, 23423),
      tags: { name: 'RecommendClassic' },
    }
  );
  console.log(`classic status=${classicRes.status} name=${classicRes.json('pizza.name')}`);

  const pizzaId = classicRes.json('pizza.id');

  const vegRes = http.post(
    `${BASE_URL}/api/pizza`,
    JSON.stringify({
      maxCaloriesPerSlice: 700,
      mustBeVegetarian: true,
      excludedIngredients: ['anchovies'],
      excludedTools: [],
      maxNumberOfToppings: 4,
      minNumberOfToppings: 2,
    }),
    {
      headers: pizzaHeaders(data.token, 23423),
      tags: { name: 'RecommendVegetarian' },
    }
  );
  console.log(`veg status=${vegRes.status} vegetarian=${vegRes.json('vegetarian')}`);

  const toolsRes = http.get(`${BASE_URL}/api/tools`, {
    headers: bearerHeaders(data.token),
    tags: { name: 'GetTools' },
  });
  console.log(`tools status=${toolsRes.status}`);

  if (pizzaId) {
    const getRes = http.get(`${BASE_URL}/api/pizza/${pizzaId}`, {
      headers: bearerHeaders(data.token),
      tags: { name: 'GetPizzaById' },
    });
    console.log(`get status=${getRes.status}`);
  }

  sleep(1);
}
