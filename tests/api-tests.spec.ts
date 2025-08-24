import { test, expect, APIRequestContext } from '@playwright/test';

test('GET user should return user data', async ({ request }) => {
  const response = await request.get('https://reqres.in/api/users/2');
  expect(response.ok()).toBeTruthy();

  const data = await response.json();
  expect(data.data.id).toBe(2);
  expect(data.data).toHaveProperty('email');
});

test('POST create user should return new user', async ({ request }) => {
  const response = await request.post('https://reqres.in/api/users', {
    data: { name: 'John', job: 'Developer' }
  });
  expect(response.ok()).toBeTruthy();

  const data = await response.json();
  expect(data).toHaveProperty('name', 'John');
  expect(data).toHaveProperty('job', 'Developer');
});

test('GET user with invalid ID should return 404', async ({ request }) => {
  const response = await request.get('https://reqres.in/api/users/23');
  expect(response.status()).toBe(404);
});
