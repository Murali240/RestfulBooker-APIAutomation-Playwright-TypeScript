import {
    BookingRequest,
    BookingPatchRequest
} from '../models/booking.types';

import {
    APIRequestContext,
    APIResponse
} from '@playwright/test';

import { API_ENDPOINTS } from '../utils/api-endpoints';


export class BookingService {

    private request: APIRequestContext;


    constructor(request: APIRequestContext) {
        this.request = request;
    }


    // ==========================================
    // CREATE AUTH TOKEN
    // ==========================================

    async createAuthToken(): Promise<APIResponse> {

        const username = process.env.API_USERNAME;
        const password = process.env.API_PASSWORD;

        if (!username || !password) {
            throw new Error(
                'API_USERNAME or API_PASSWORD is not defined in the .env file'
            );
        }

        return await this.request.post(
            API_ENDPOINTS.AUTH,
            {
                data: {
                    username,
                    password
                }
            }
        );
    }


    // ==========================================
    // CREATE AUTH TOKEN WITH CUSTOM CREDENTIALS
    // ==========================================

    async createAuthTokenWithCredentials(
        username: string,
        password: string
    ): Promise<APIResponse> {

        return await this.request.post(
            API_ENDPOINTS.AUTH,
            {
                data: {
                    username,
                    password
                }
            }
        );
    }


    // ==========================================
    // GET ALL BOOKINGS
    // ==========================================

    async getAllBookings(): Promise<APIResponse> {

        return await this.request.get(
            API_ENDPOINTS.BOOKING
        );
    }


    // ==========================================
    // GET BOOKING BY ID
    // ==========================================

    async getBookingById(
        bookingId: number
    ): Promise<APIResponse> {

        return await this.request.get(
            API_ENDPOINTS.BOOKING_BY_ID(bookingId)
        );
    }


    // ==========================================
    // GET BOOKINGS BY FIRSTNAME
    // ==========================================

    async getBookingsByFirstname(
        firstname: string
    ): Promise<APIResponse> {

        return await this.request.get(
            API_ENDPOINTS.BOOKING_BY_FIRSTNAME(firstname)
        );
    }


    // ==========================================
    // CREATE BOOKING
    // ==========================================

    async createBooking(
        bookingData: BookingRequest
    ): Promise<APIResponse> {

        return await this.request.post(
            API_ENDPOINTS.BOOKING,
            {
                data: bookingData
            }
        );
    }


    // ==========================================
    // PUT UPDATE BOOKING
    // ==========================================

    async updateBooking(
        bookingId: number,
        token: string,
        bookingData: BookingRequest
    ): Promise<APIResponse> {

        return await this.request.put(
            API_ENDPOINTS.BOOKING_BY_ID(bookingId),
            {
                headers: {
                    Cookie: `token=${token}`
                },
                data: bookingData
            }
        );
    }


    // ==========================================
    // PUT UPDATE BOOKING - WITHOUT AUTH
    // ==========================================

    async updateBookingWithoutAuth(
        bookingId: number,
        bookingData: BookingRequest
    ): Promise<APIResponse> {

        return await this.request.put(
            API_ENDPOINTS.BOOKING_BY_ID(bookingId),
            {
                data: bookingData
            }
        );
    }


    // ==========================================
    // PATCH UPDATE BOOKING
    // ==========================================

    async patchBooking(
        bookingId: number,
        token: string,
        bookingData: BookingPatchRequest
    ): Promise<APIResponse> {

        return await this.request.patch(
            API_ENDPOINTS.BOOKING_BY_ID(bookingId),
            {
                headers: {
                    Cookie: `token=${token}`
                },
                data: bookingData
            }
        );
    }


    // ==========================================
    // PATCH UPDATE BOOKING - WITHOUT AUTH
    // ==========================================

    async patchBookingWithoutAuth(
        bookingId: number,
        bookingData: BookingPatchRequest
    ): Promise<APIResponse> {

        return await this.request.patch(
            API_ENDPOINTS.BOOKING_BY_ID(bookingId),
            {
                data: bookingData
            }
        );
    }


    // ==========================================
    // DELETE BOOKING
    // ==========================================

    async deleteBooking(
        bookingId: number,
        token: string
    ): Promise<APIResponse> {

        return await this.request.delete(
            API_ENDPOINTS.BOOKING_BY_ID(bookingId),
            {
                headers: {
                    Cookie: `token=${token}`
                }
            }
        );
    }

    // ==========================================
    // DELETE BOOKING - WITHOUT AUTH
    // ==========================================

    async deleteBookingWithoutAuth(
        bookingId: number
    ): Promise<APIResponse> {

        return await this.request.delete(
            API_ENDPOINTS.BOOKING_BY_ID(bookingId)
        );
    }

}