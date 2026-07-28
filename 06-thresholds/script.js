import http from 'k6/http';
import { check, sleep } from 'k6';
import {
  BASE_URL,
  login,
  pizzaHeaders,
  defaultRestrictions,
} from '../lib/quickpizza.js';

/**
 * 06 — Thresholds
 */
export const options = {
  vus: 5,
  duration: '30s',
  thresholds: {
    http_req_failed: ['rate<0.01'],
    http_req_duration: ['p(95)<1500'],
    checks: ['rate>0.99'],
  },
};

export function setup() {
  return { token: login() };
}

export default function (data) {
  const res = http.post(
    `${BASE_URL}/api/pizza`,
    JSON.stringify(defaultRestrictions),
    { headers: pizzaHeaders(data.token, __VU) }
  );

  check(res, {
    'status is 200': (r) => r.status === 200,
    'has pizza': (r) => !!r.json('pizza.name'),
  });

  sleep(1);
}
