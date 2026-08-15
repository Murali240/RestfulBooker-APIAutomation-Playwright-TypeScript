import { BookingRequest } from '../models/booking.types';

export const createBookingData: BookingRequest = {
    firstname: 'API',
    lastname: 'Automation',
    totalprice: 500,
    depositpaid: true,
    bookingdates: {
        checkin: '2026-09-01',
        checkout: '2026-09-05'
    },
    additionalneeds: 'Breakfast'
};

export const updateBookingData = {
    firstname: 'API',
    lastname: 'PUTUpdated',
    totalprice: 1000,
    depositpaid: false,
    bookingdates: {
        checkin: '2026-10-01',
        checkout: '2026-10-10'
    },
    additionalneeds: 'Lunch'
};

export const patchBookingData = {
    lastname: 'PATCHUpdated'
};

export const deleteBookingData: BookingRequest = {
    firstname: 'API',
    lastname: 'DeleteTest',
    totalprice: 600,
    depositpaid: true,
    bookingdates: {
        checkin: '2026-09-10',
        checkout: '2026-09-15'
    },
    additionalneeds: 'Breakfast'
};