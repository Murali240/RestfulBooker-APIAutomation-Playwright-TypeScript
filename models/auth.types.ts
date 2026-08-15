// ==========================================
// AUTH RESPONSE
// ==========================================

export interface AuthResponse {
    token: string;
}


// ==========================================
// INVALID AUTH RESPONSE
// ==========================================

export interface InvalidAuthResponse {
    reason: string;
}