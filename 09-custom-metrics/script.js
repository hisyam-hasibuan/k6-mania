import http from 'k6/http';
import { check, sleep } from 'k6';
import { Counter, Rate, Trend } from 'k6/metrics';
import {
  BASE_URL,
  login,
  pizzaHeaders,
  defaultRestrictions,
} from '../lib/quickpizza.js';

/**
 * 09 — Custom Metrics
 */
const pizzasOrdered = new Counter('pizzas_ordered');
const businessOk = new Rate('business_ok');
const pizzaDuration = new Trend('pizza_duration');
const ingredientsCount = new Trend('ingredients_count');

export const options = {
  vus: 3,
  duration: '30s',
  thresholds: {
    http_req_failed: ['rate<0.01'],
    business_ok: ['rate>0.95'],
    pizza_duration: ['p(95)<1500'],
  },
};

export function setup() {
  return { token: login() };
}

export default function (data) {
  const start = Date.now();

  const res = http.post(
    `${BASE_URL}/api/pizza`,
    JSON.stringify(defaultRestrictions),
    { headers: pizzaHeaders(data.token, __VU) }
  );

  const ok = check(res, {
    'status 200': (r) => r.status === 200,
    'has pizza name': (r) => !!r.json('pizza.name'),
  });

  if (ok) {
    pizzasOrdered.add(1);
    ingredientsCount.add(res.json('pizza.ingredients').length);
  }

  businessOk.add(ok);
  pizzaDuration.add(Date.now() - start);

  sleep(1);
}
