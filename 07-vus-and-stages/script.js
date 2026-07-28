import http from 'k6/http';
import { check, sleep } from 'k6';
import {
  BASE_URL,
  login,
  pizzaHeaders,
  defaultRestrictions,
} from '../lib/quickpizza.js';

/**
 * 07 — Load profile dengan stages
 */
export const options = {
  stages: [
    { duration: '20s', target: 5 },
    { duration: '40s', target: 5 },
    { duration: '20s', target: 0 },
  ],
  thresholds: {
    http_req_failed: ['rate<0.01'],
    http_req_duration: ['p(95)<1500'],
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
    'pizza status 200': (r) => r.status === 200,
  });

  sleep(1);
}
