import { APIRequestContext } from '@playwright/test';

import { API_ENDPOINTS } from './api-endpoints';
import { AuthResponse } from '../models/auth.types';


export async function getAuthToken(
    request: APIRequestContext
): Promise<string> {

    const username = process.env.API_USERNAME;
    const password = process.env.API_PASSWORD;

    if (!username || !password) {
        throw new Error(
            'API_USERNAME or API_PASSWORD is not defined in the .env file'
        );
    }

    const response =
        await request.post(
            API_ENDPOINTS.AUTH,
            {
                data: {
                    username,
                    password
                }
            }
        );

    if (response.status() !== 200) {
        throw new Error(
            `Authentication failed. Status: ${response.status()}`
        );
    }

    const responseBody: AuthResponse = await response.json();

    if (
        !responseBody.token ||
        typeof responseBody.token !== 'string'
    ) {
        throw new Error(
            'Authentication token was not returned'
        );
    }

    return responseBody.token;
}