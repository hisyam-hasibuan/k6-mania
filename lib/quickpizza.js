import http from 'k6/http';

export const BASE_URL = __ENV.BASE_URL || 'https://quickpizza.grafana.com';

/**
 * Kredensial demo publik QuickPizza (bukan secret pribadi).
 * Docs: https://grafana.com/docs/k6/latest/examples/get-started-with-k6/test-for-functional-behavior/
 * Override: k6 run -e QP_USERNAME=... -e QP_PASSWORD=... script.js
 */
const DEMO_USERNAME = __ENV.QP_USERNAME || 'default';
const DEMO_PASSWORD = __ENV.QP_PASSWORD || '12345678';

/**
 * Login user demo QuickPizza. Panggil dari setup().
 */
export function login(username = DEMO_USERNAME, password = DEMO_PASSWORD) {
  const res = http.post(
    `${BASE_URL}/api/users/token/login`,
    JSON.stringify({ username, password }),
    { headers: { 'Content-Type': 'application/json' } }
  );

  if (res.status !== 200 || !res.json('token')) {
    throw new Error(`login failed: ${res.status} ${res.body}`);
  }

  return res.json('token');
}

export function pizzaHeaders(token, userId = 23423) {
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
    'X-User-ID': String(userId),
  };
}

export function bearerHeaders(token) {
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  };
}

export const defaultRestrictions = {
  maxCaloriesPerSlice: 500,
  mustBeVegetarian: false,
  excludedIngredients: ['pepperoni'],
  excludedTools: ['knife'],
  maxNumberOfToppings: 6,
  minNumberOfToppings: 2,
};
