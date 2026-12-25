const {test, expect} = require('@playwright/test');

test('1. health check - verify API is alive', async ({request}) => {
    const response = await request.get('https://dummyjson.com/products/1');
    console.log('Status:', response.status());
    // console.log('Body:', await response.text()); // Use .text() because .json() crashes if the server returns HTML/plain text!
    //check the server response status code
    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    //check the server response body
    expect(responseBody).toBeDefined();
    expect(responseBody).not.toBeNull();
    // expect (responseBody.id).toBe(1);
    console.log('product title:', responseBody.title);

    console.log('Full Response Body:\n', JSON.stringify(responseBody, null, 2));

})