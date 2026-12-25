const { test, expect } = require('@playwright/test');

const BASE_URL = 'https://dummyjson.com';

test('1. login- generate auth token', async ({ request }) => {
  const response = await request.post(`${BASE_URL}/auth/login`, {
    data: {
      username: 'emilys',
      password: 'emilyspass',
    },
  });

  console.log('Status:', response.status());
  const body = await response.json();
  console.log('Login Response:', body);

  expect(response.status()).toBe(200);
  expect(body.accessToken).toBeDefined();
});

test('2. POST- create a new product', async ({ request }) => {
  const response = await request.post(`${BASE_URL}/products/add`, {
    data: {
      title: 'New Product',
      price: 100,
      category: 'books',
    },
  });

  expect(response.status()).toBe(201);
  const body = await response.json();
  console.log('Created Product:\n', JSON.stringify(body, null, 2));
  expect(body).toBeDefined();
  expect(body.title).toBe('New Product');
  expect(body.price).toBe(100);
  expect(body.category).toBe('books');
});

test('3. PUT- update an existing product with auth header', async({request}) => {
    const authResponse = await request.post(`${BASE_URL}/auth/login`, {
        data: { username: 'emilys', password: 'emilyspass' }
    });
    const { accessToken } = await authResponse.json();

    //step2:send the PUT request with bearer token in the header
    const updateRes= await request.put(`${BASE_URL}/products/1`,{
        headers: {
            Authorization: `Bearer ${accessToken}`,
        },
        data: {
            title: 'Updated Product Title',
            price: 150,
            category: 'electronics',
        }
    })

    expect(updateRes.status()).toBe(200);
    const updateBody = await updateRes.json();
    console.log('Updated Product:\n', JSON.stringify(updateBody, null, 2));
    expect(updateBody.title).toBe('Updated Product Title');
    expect(updateBody.price).toBe(150);
    expect(updateBody.category).toBe('electronics');
});

test('4. DELETE - Remove a product', async ({ request }) => {
  const deleteRes = await request.delete(`${BASE_URL}/products/1`);

  expect(deleteRes.status()).toBe(200);

  const body = await deleteRes.json();
  console.log('Deleted Response:\n', JSON.stringify(body, null, 2));

  expect(body.isDeleted).toBe(true);
});
