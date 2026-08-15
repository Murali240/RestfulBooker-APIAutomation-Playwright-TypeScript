import { test } from '../fixtures/api.fixture';

import {
    expectStatus,
    expectDefined,
    expectType
} from '../utils/api-assertions';

import { setAllureSuite } from '../utils/allure-helper';

import { Logger } from '../utils/logger';


test(
    'API fixture - verify booking service and token @fixture @positive',

    async ({ bookingService, authToken }) => {


        // ============================================================
        // TEST START
        // ============================================================

        Logger.testStart(
            'API fixture - verify booking service and token'
        );


        // ============================================================
        // ALLURE SUITE
        // ============================================================

        await setAllureSuite('Utilities');


        // ============================================================
        // STEP 1: VALIDATE AUTHENTICATION FIXTURE
        // ============================================================

        Logger.step(
            'Validating authentication token from authToken fixture'
        );


        Logger.info(
            `Fixture Token: ${authToken}`
        );


        Logger.assertion(
            'Authentication token should be defined'
        );


        expectDefined(
            authToken,
            'Authentication token'
        );


        Logger.success(
            'Authentication token is defined'
        );


        Logger.assertion(
            'Authentication token should be a string'
        );


        expectType(
            authToken,
            'string',
            'Authentication token'
        );


        Logger.success(
            'Authentication token type validation passed'
        );


        Logger.assertion(
            'Authentication token should not be empty'
        );


        if (authToken.length === 0) {

            throw new Error(
                'Expected authentication token to contain a value'
            );
        }


        Logger.success(
            'Authentication token is not empty'
        );


        // ============================================================
        // STEP 2: VALIDATE BOOKING SERVICE FIXTURE
        // ============================================================

        Logger.step(
            'Validating bookingService fixture'
        );


        const response =
            await bookingService.getAllBookings();


        Logger.request(
            'GET',
            '/booking'
        );


        Logger.responseStatus(
            response.status()
        );


        // ============================================================
        // STEP 3: VALIDATE API RESPONSE
        // ============================================================

        Logger.assertion(
            'Booking service should return HTTP 200'
        );


        await expectStatus(
            response,
            200
        );


        Logger.success(
            'Booking service returned expected 200 status'
        );


        // ============================================================
        // TEST END
        // ============================================================

        Logger.testEnd(
            'API fixture - verify booking service and token'
        );
    }
);