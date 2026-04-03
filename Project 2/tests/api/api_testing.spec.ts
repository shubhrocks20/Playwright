import {expect, test} from '@playwright/test';
import alltodos from '../../test-data/todo-result.json'
test.describe('API Testing', () => {
    test('Get all user and verify', async({request}) => {
        const response = await request.get('https://jsonplaceholder.typicode.com/todos')
        expect(response.status()).toBe(200);
        console.log(`All Details ${response.status()}  ${response.body()} ${response.url()}`);

        const body = await response.json();
        expect(body).toEqual(alltodos)
    })

    test('Get single user as response', async({request}) => {
        const response = await request.get('https://jsonplaceholder.typicode.com/todos/1');
        expect(response.status()).toBe(200)

        const body = await response.json();
        expect(body.userId).toBe(1)
        expect(body.title).toBe("delectus aut au")
        expect(body.completed).toBeFalsy();
    })
    test('Create single user', async({request}) => {
        const newTodo = {
            title: 'created by shubham',
            completed: false,
            userId: 1
        }

        const response = await request.post('https://jsonplaceholder.typicode.com/todos', {
            data: newTodo
        })

        const body = await response.json()
        console.log("Response of new user creation is : ", body);
        expect(response.status()).toBe(200)
        expect(body.title).toBe(newTodo.title);
        expect(body.userId).toBe(newTodo.userId);

    })
})