import http from 'k6/http';
import { check, sleep, group } from 'k6';
import { SharedArray } from 'k6/data';
import { Counter, Rate } from 'k6/metrics';
import { randomString } from 'https://jslib.k6.io/k6-utils/1.4.0/index.js';
import { BASE_URL, pizzaHeaders, bearerHeaders } from '../lib/quickpizza.js';

/**
 * 12 — Mini Project
 * setup: register user baru + login
 * journey: recommend → tools → rate
 */
const profiles = new SharedArray('profiles', function () {
  return JSON.parse(open('./data/profiles.json'));
});

const pizzasOrdered = new Counter('pizzas_ordered');
const journeyOk = new Rate('journey_ok');
// Password untuk user acak yang dibuat di setup — bukan kredensial pribadi
const PASSWORD = __ENV.WORKSHOP_PASSWORD || 'workshop-only-not-a-secret';

export const options = {
  stages: [
    { duration: '20s', target: 5 },
    { duration: '40s', target: 5 },
    { duration: '20s', target: 0 },
  ],
  thresholds: {
    http_req_failed: ['rate<0.02'],
    checks: ['rate>0.95'],
    http_req_duration: ['p(95)<2000'],
    journey_ok: ['rate>0.90'],
  },
};

export function setup() {
  const username = `k6_${randomString(8)}@example.com`;

  const registerRes = http.post(
    `${BASE_URL}/api/users`,
    JSON.stringify({ username, password: PASSWORD }),
    { headers: { 'Content-Type': 'application/json' } }
  );

  check(registerRes, {
    'setup register 201': (r) => r.status === 201,
  });

  const loginRes = http.post(
    `${BASE_URL}/api/users/token/login`,
    JSON.stringify({ username, password: PASSWORD }),
    { headers: { 'Content-Type': 'application/json' } }
  );

  const token = loginRes.json('token');
  check(loginRes, {
    'setup login 200': (r) => r.status === 200,
    'setup has token': () => typeof token === 'string' && token.length > 0,
  });

  return { token, username };
}

export default function (data) {
  const profile = profiles[__ITER % profiles.length];
  let ok = true;
  let pizzaId = 1;

  group('recommend_pizza', function () {
    const pizzaRes = http.post(
      `${BASE_URL}/api/pizza`,
      JSON.stringify(profile.restrictions),
      {
        headers: pizzaHeaders(data.token, profile.customerId),
        tags: { name: 'RecommendPizza' },
      }
    );

    const pizzaOk = check(pizzaRes, {
      'pizza 200': (r) => r.status === 200,
      'pizza has name': (r) => !!r.json('pizza.name'),
      'pizza has id': (r) => r.json('pizza.id') !== undefined,
    });

    if (pizzaOk) {
      pizzasOrdered.add(1);
      pizzaId = pizzaRes.json('pizza.id');
    }

    ok = pizzaOk && ok;
    sleep(Math.random() * 1 + 0.5);
  });

  group('browse_tools', function () {
    const toolsRes = http.get(`${BASE_URL}/api/tools`, {
      headers: bearerHeaders(data.token),
      tags: { name: 'GetTools' },
    });

    ok =
      check(toolsRes, {
        'tools 200': (r) => r.status === 200,
        'tools list': (r) => Array.isArray(r.json('tools')),
      }) && ok;
  });

  group('rate_pizza', function () {
    const ratingRes = http.post(
      `${BASE_URL}/api/ratings`,
      JSON.stringify({
        stars: (__ITER % 5) + 1,
        pizza_id: pizzaId,
      }),
      {
        headers: bearerHeaders(data.token),
        tags: { name: 'CreateRating' },
      }
    );

    ok =
      check(ratingRes, {
        'rating 201': (r) => r.status === 201,
        'rating has id': (r) => r.json('id') !== undefined,
      }) && ok;
  });

  journeyOk.add(ok);
  sleep(Math.random() * 1 + 0.5);
}
