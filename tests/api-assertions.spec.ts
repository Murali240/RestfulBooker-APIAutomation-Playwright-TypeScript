import { test } from '@playwright/test';

import { BookingService } from '../services/booking.service';

import {
    expectStatus,
    expectJsonResponse,
    expectBookingDetails
} from '../utils/api-assertions';

import { createBookingData } from '../test-data/booking.data';

import { BookingResponse } from '../models/booking.types';

import { setAllureSuite } from '../utils/allure-helper';


test(
    'Validate reusable API assertions @positive @utility',
    async ({ request }) => {

        await setAllureSuite('Utilities');


        // ==========================================
        // STEP 1: Create Booking Service
        // ==========================================

        const bookingService =
            new BookingService(request);


        // ==========================================
        // STEP 2: Create Booking
        // ==========================================

        const postResponse =
            await bookingService.createBooking(
                createBookingData
            );


        // ==========================================
        // STEP 3: Validate Status
        // ==========================================

        await expectStatus(
            postResponse,
            200
        );


        // ==========================================
        // STEP 4: Validate JSON Response
        // ==========================================

        await expectJsonResponse(
            postResponse
        );


        // ==========================================
        // STEP 5: Parse Typed Response
        // ==========================================

        const responseBody: BookingResponse =
            await postResponse.json();


        // ==========================================
        // STEP 6: Validate Booking Details
        // ==========================================

        expectBookingDetails(
            responseBody.booking,
            createBookingData
        );


        console.log(
            'Status, JSON and booking validation passed'
        );
    }
);