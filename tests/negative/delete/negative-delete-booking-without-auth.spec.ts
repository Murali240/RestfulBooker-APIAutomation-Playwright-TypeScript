import { test, expect } from '../../../fixtures/api.fixture';

import {
    expectStatus,
    expectJsonResponse
} from '../../../utils/api-assertions';

import { BookingResponse } from '../../../models/booking.types';

import { deleteBookingData } from '../../../test-data/booking.data';

import { setAllureSuite } from '../../../utils/allure-helper';


test(
    'DELETE booking without authentication @negative @auth @regression',

    async ({ bookingService }) => {

        // ==========================================
        // ALLURE SUITE
        // ==========================================

        await setAllureSuite('Authentication');


        // ==========================================
        // STEP 1: Create Booking
        // ==========================================

        const postResponse =
            await bookingService.createBooking(
                deleteBookingData
            );


        // ==========================================
        // STEP 2: Validate POST Status
        // ==========================================

        await expectStatus(
            postResponse,
            200
        );


        // ==========================================
        // STEP 3: Validate POST JSON Response
        // ==========================================

        await expectJsonResponse(
            postResponse
        );


        // ==========================================
        // STEP 4: Parse Typed POST Response
        // ==========================================

        const postResponseBody: BookingResponse =
            await postResponse.json();


        const bookingId =
            postResponseBody.bookingid;


        expect(
            bookingId
        ).toBeDefined();


        expect(
            typeof bookingId
        ).toBe('number');


        console.log(
            'Created Booking ID:',
            bookingId
        );


        // ==========================================
        // STEP 5: DELETE Without Authentication
        // ==========================================

        const deleteResponse =
            await bookingService.deleteBookingWithoutAuth(
                bookingId
            );


        // ==========================================
        // STEP 6: Validate DELETE Status
        // ==========================================

        console.log(
            'DELETE Status:',
            deleteResponse.status()
        );


        await expectStatus(
            deleteResponse,
            403
        );


        // ==========================================
        // STEP 7: Validate DELETE Response
        // ==========================================

        const responseBody =
            await deleteResponse.text();


        console.log(
            'DELETE Response:',
            responseBody
        );


        expect(
            responseBody
        ).toBe('Forbidden');
    }
);