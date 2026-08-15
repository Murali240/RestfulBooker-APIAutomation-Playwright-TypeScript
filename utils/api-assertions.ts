import { expect, APIResponse } from '@playwright/test';

import { Booking } from '../models/booking.types';


// ============================================================
// STATUS CODE ASSERTION
// ============================================================

export async function expectStatus(
    response: APIResponse,
    expectedStatus: number
): Promise<void> {

    expect(
        response.status(),
        `Expected status ${expectedStatus}, but received ${response.status()}`
    ).toBe(expectedStatus);
}


// ============================================================
// JSON RESPONSE ASSERTION
// ============================================================

export async function expectJsonResponse(
    response: APIResponse
): Promise<void> {

    const contentType =
        response.headers()['content-type'];

    expect(
        contentType,
        'Expected API response to be JSON'
    ).toContain('application/json');
}


// ============================================================
// BOOKING DETAILS ASSERTION
// ============================================================

export function expectBookingDetails(
    actual: Booking,
    expected: Booking
): void {

    expect(actual.firstname)
        .toBe(expected.firstname);

    expect(actual.lastname)
        .toBe(expected.lastname);

    expect(actual.totalprice)
        .toBe(expected.totalprice);

    expect(actual.depositpaid)
        .toBe(expected.depositpaid);

    expect(actual.bookingdates.checkin)
        .toBe(expected.bookingdates.checkin);

    expect(actual.bookingdates.checkout)
        .toBe(expected.bookingdates.checkout);

    expect(actual.additionalneeds)
        .toBe(expected.additionalneeds);
}


// ============================================================
// GENERIC DEFINED VALUE ASSERTION
// ============================================================

export function expectDefined(
    value: unknown,
    message: string
): void {

    expect(
        value,
        message
    ).toBeDefined();
}


// ============================================================
// GENERIC TYPE ASSERTION
// ============================================================

export function expectType(
    value: unknown,
    expectedType: string,
    message: string
): void {

    expect(
        typeof value,
        message
    ).toBe(expectedType);
}

// ============================================================
// ARRAY NOT EMPTY ASSERTION
// ============================================================

export function expectArrayNotEmpty(
    value: unknown[],
    message: string
): void {

    expect(
        value.length,
        `${message} should contain at least one item`
    ).toBeGreaterThan(0);
}

// ============================================================
// BOOKING ID ASSERTION
// ============================================================

export function expectBookingId(
    bookingId: unknown
): void {

    expectDefined(
        bookingId,
        'Booking ID'
    );

    expectType(
        bookingId,
        'number',
        'Booking ID'
    );
}

export function expectNull(
    actual: unknown,
    fieldName: string
): void {

    if (actual !== null) {

        throw new Error(
            `Expected ${fieldName} to be null but received ${JSON.stringify(actual)}`
        );
    }
}


export function expectEqual(
    actual: unknown,
    expected: unknown,
    fieldName: string
): void {

    if (actual !== expected) {

        throw new Error(
            `Expected ${fieldName} to be ${JSON.stringify(expected)} but received ${JSON.stringify(actual)}`
        );
    }
}

export function expectContains(
    actual: string,
    expected: string,
    fieldName: string
): void {

    if (!actual.includes(expected)) {

        throw new Error(
            `Expected ${fieldName} to contain "${expected}" but received "${actual}"`
        );
    }
}