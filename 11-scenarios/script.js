import http from 'k6/http';
import { check, sleep } from 'k6';
import { BASE_URL, login, pizzaHeaders } from '../lib/quickpizza.js';

/**
 * 11 — Scenarios
 */
export const options = {
  scenarios: {
    browse: {
      executor: 'ramping-vus',
      startVUs: 0,
      stages: [
        { duration: '15s', target: 3 },
        { duration: '30s', target: 3 },
        { duration: '15s', target: 0 },
      ],
      gracefulRampDown: '5s',
      exec: 'browseLight',
      tags: { flow: 'browse' },
    },
    recommend: {
      executor: 'constant-arrival-rate',
      rate: 2,
      timeUnit: '1s',
      duration: '60s',
      preAllocatedVUs: 3,
      maxVUs: 6,
      exec: 'recommendClassic',
      tags: { flow: 'recommend' },
    },
  },
  thresholds: {
    http_req_failed: ['rate<0.02'],
    'http_req_duration{flow:browse}': ['p(95)<1500'],
    'http_req_duration{flow:recommend}': ['p(95)<2000'],
    checks: ['rate>0.95'],
  },
};

export function setup() {
  return { token: login() };
}

export function browseLight(data) {
  const res = http.post(
    `${BASE_URL}/api/pizza`,
    JSON.stringify({
      maxCaloriesPerSlice: 400,
      mustBeVegetarian: true,
      excludedIngredients: ['bacon'],
      excludedTools: [],
      maxNumberOfToppings: 3,
      minNumberOfToppings: 2,
    }),
    {
      headers: pizzaHeaders(data.token, __VU),
      tags: { name: 'LightPizza' },
    }
  );

  check(res, {
    'browse status 200': (r) => r.status === 200,
    'has pizza': (r) => !!r.json('pizza.name'),
  });

  sleep(Math.random() * 2 + 1);
}

export function recommendClassic(data) {
  const res = http.post(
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
      headers: pizzaHeaders(data.token, __VU * 1000 + __ITER),
      tags: { name: 'ClassicPizza' },
    }
  );

  check(res, {
    'recommend status 200': (r) => r.status === 200,
    'has pizza': (r) => !!r.json('pizza.name'),
  });
}
