import jwt, { JwtPayload, SignOptions } from "jsonwebtoken";

/**
 * Generates a JSON Web Token (JWT) with the provided payload, secret, and expiration time
 *
 * @param payload - The data to be encoded in the token (typically user information)
 * @param secret - The secret key used to sign the token (should be from environment variables)
 * @param expiresIn - Token expiration time (e.g., '1h', '7d', '30m')
 * @returns A signed JWT string that can be sent to clients for authentication
 *
 * @example
 * const token = generateToken(
 *   { userId: 123, email: "user@example.com" },
 *   process.env.JWT_SECRET,
 *   "1h"
 * );
 */
export const generateToken = (
  payload: JwtPayload,
  secret: string,
  expiresIn: string
): string => {
  const token = jwt.sign(payload, secret, {
    expiresIn,
  } as SignOptions);

  return token;
};

/**
 * Verifies and decodes a JSON Web Token (JWT) using the provided secret
 *
 * @param token - The JWT string to be verified (typically from Authorization header)
 * @param secret - The secret key used to verify the token (must match the signing secret)
 * @returns The decoded token payload if verification is successful
 * @throws {JsonWebTokenError} If token is invalid, expired, or malformed
 * @throws {NotBeforeError} If current time is before the nbf claim
 * @throws {TokenExpiredError} If the token has expired
 *
 * @example
 * try {
 *   const decoded = verifyToken(token, process.env.JWT_SECRET);
 *   console.log(decoded.userId); // Access decoded payload
 * } catch (error) {
 *   console.error("Token verification failed:", error.message);
 * }
 */
export const verifyToken = (
  token: string,
  secret: string
): string | JwtPayload => {
  const verifiedToken = jwt.verify(token, secret);
  return verifiedToken;
};
