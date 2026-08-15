import { test as base } from '@playwright/test';

import { BookingService } from '../services/booking.service';
import { getAuthToken } from '../utils/auth.helper';


// ==========================================
// Fixture Types
// ==========================================

type ApiFixtures = {
    bookingService: BookingService;
    authToken: string;
};


// ==========================================
// Extended Playwright Test
// ==========================================

export const test = base.extend<ApiFixtures>({

    // ==========================================
    // Booking Service Fixture
    // ==========================================

    bookingService: async ({ request }, use) => {

        const bookingService =
            new BookingService(request);

        await use(bookingService);
    },


    // ==========================================
    // Authentication Token Fixture
    // ==========================================

    authToken: async ({ request }, use) => {

        const token =
            await getAuthToken(request);

        await use(token);
    }
});


// ==========================================
// Export Expect
// ==========================================

export { expect } from '@playwright/test';