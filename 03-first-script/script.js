import http from 'k6/http';
import { sleep } from 'k6';
import {
  BASE_URL,
  login,
  pizzaHeaders,
  defaultRestrictions,
} from '../lib/quickpizza.js';

/**
 * 03 — Script Pertama (Smoke Test)
 */
export const options = {
  vus: 1,
  duration: '10s',
};

export function setup() {
  return { token: login() };
}

export default function (data) {
  const res = http.post(
    `${BASE_URL}/api/pizza`,
    JSON.stringify(defaultRestrictions),
    { headers: pizzaHeaders(data.token) }
  );

  console.log(
    `status=${res.status} pizza=${res.json('pizza.name')} ingredients=${res.json('pizza.ingredients').length}`
  );

  sleep(1);
}
