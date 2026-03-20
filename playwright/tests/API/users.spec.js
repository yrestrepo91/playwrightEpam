import { test, expect } from '@playwright/test'
import { describe } from 'node:test'
describe('Users API tests', () => {

    test('GET user 2', async ({ request }) => {
        const response = await request.get('https://formatjsononline.com/api/users/usr_2')
        expect(response.status()).toBe(200)
        const users = await response.json()
        expect(users.success).toBeTruthy()
        expect(users.data.email).toBeDefined()
        expect(users.data.id).toBe('usr_2')
    })

    test('GET user 99', async ({ request }) => {
        const response = await request.get('https://formatjsononline.com/api/users/usr_99')
        expect(response.status()).toBe(404)
        const users = await response.json()
        expect(users.success).toBeFalsy()
        expect(users.error.message).toBe('User not found')
    })
})