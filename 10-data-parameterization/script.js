import http from 'k6/http';
import { check, sleep } from 'k6';
import { SharedArray } from 'k6/data';
import { BASE_URL, login, pizzaHeaders } from '../lib/quickpizza.js';

/**
 * 10 — Data Parameterization
 */
const profiles = new SharedArray('profiles', function () {
  return JSON.parse(open('./data/profiles.json'));
});

export const options = {
  vus: 3,
  duration: '20s',
  thresholds: {
    http_req_failed: ['rate<0.01'],
    checks: ['rate>0.99'],
  },
};

export function setup() {
  return { token: login() };
}

export default function (data) {
  const profile = profiles[__ITER % profiles.length];

  const res = http.post(
    `${BASE_URL}/api/pizza`,
    JSON.stringify(profile.restrictions),
    {
      headers: pizzaHeaders(data.token, profile.customerId),
      tags: { name: 'RecommendPizza', profile: profile.name },
    }
  );

  check(res, {
    'status is 200': (r) => r.status === 200,
    'has pizza name': (r) => typeof r.json('pizza.name') === 'string',
  });

  console.log(
    `VU=${__VU} ITER=${__ITER} profile=${profile.name} pizza=${res.json('pizza.name')}`
  );

  sleep(1);
}
