export const API_ENDPOINTS = {

    // ==========================================
    // Authentication
    // ==========================================

    AUTH: '/auth',


    // ==========================================
    // Booking
    // ==========================================

    BOOKING: '/booking',

    BOOKING_BY_ID: (bookingId: number) =>
        `/booking/${bookingId}`,

    BOOKING_BY_FIRSTNAME: (firstname: string) =>
        `/booking?firstname=${encodeURIComponent(firstname)}`

};