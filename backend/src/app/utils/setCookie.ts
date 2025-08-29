import { Response } from "express";
import { envVars } from "../config/env";

export interface AuthTokens {
  accessToken?: string;
  refreshToken?: string;
}

/**
 * Sets authentication cookies for access and refresh tokens with secure configurations
 *
 * @param res - Express Response object to set cookies on
 * @param tokenInfo - Object containing optional accessToken and refreshToken
 *
 * @example
 * // After successful authentication
 * setAuthCookie(res, {
 *   accessToken: "eyJhbGciOiJIUzI1NiIs...",
 *   refreshToken: "eyJhbGciOiJIUzI1NiIs..."
 * });
 *
 * @security
 * - Uses httpOnly flag to prevent XSS attacks
 * - Uses secure flag in production to ensure HTTPS-only transmission
 * - Uses sameSite=none for cross-site requests (useful for APIs serving multiple frontends)
 */
export const setAuthCookie = (res: Response, tokenInfo: AuthTokens): void => {
  if (tokenInfo.accessToken) {
    res.cookie("accessToken", tokenInfo.accessToken, {
      httpOnly: true, // Prevents JavaScript access to the cookie
      secure: envVars.NODE_ENV === "production", // Only send over HTTPS in production
      sameSite: "none", // Allow cross-site requests (for APIs separate from frontend)
    });
  }

  if (tokenInfo.refreshToken) {
    res.cookie("refreshToken", tokenInfo.refreshToken, {
      httpOnly: true,
      secure: envVars.NODE_ENV === "production",
      sameSite: "none",
    });
  }
};
