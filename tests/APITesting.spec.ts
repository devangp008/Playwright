import test, { expect, request } from "@playwright/test";

 // API Request Headers : is a key value pairs sent be client application to server to provide necessary
 // information to validate the request
 // GET : to fetch information from server
 // POST : to create some data on server [ Example : Create User]
 // PUT : to update user data on server [ Example : Update user address on server]
 // PATCH : to update minium data [Example : Update user designation on server]
 // DELETE : to delete record/data from server [ Example : Delete user]


test("GET API test", async({request}) => {

    const response =request.get("https://jsonplaceholder.typicode.com/posts/1",{
        headers: {
            'Content-Type': 'application/json'
        }
    });

    //Assert response code
    expect((await response).status()).toBe(200);

    //Assert response body
    const body = await (await response).json();
    console.log(body);
    expect(body).toHaveProperty('id',1);
    expect(body).toHaveProperty('title','sunt aut facere repellat provident occaecati excepturi optio reprehenderit');

})


test("Post API call",async({request})=>{
    const response = await request.post("https://jsonplaceholder.typicode.com/posts",{
        headers :{
            'Content-Type': 'application/json'
        },
        data :{
                "userId": 311,
                "title": "test title",
                "body": "Test Body"
        }
    })
    expect(response.status()).toBe(201);
    const body = await response.json();
    expect(body).toMatchObject({"userId": 311,
                "title": "test title",
                "body": "Test Body"})
})


test("Put API call",async({request})=>{
    const response = await request.put("https://jsonplaceholder.typicode.com/posts/12",{
        headers :{
            'Content-Type': 'application/json'
        },
        data :{
                "id": 12,
                "title": "Updated title",
                "body": "Updated Body"
        }
    })
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.title).toBe("Updated title")
})


test("Delete API call", async({request})=>{
    const response = await request.delete("https://jsonplaceholder.typicode.com/posts/1");
    expect(response.status()).toBe(200);
})


