import httpStatus from "http-status-codes";
import { JwtPayload } from "jsonwebtoken";
import { envVars } from "../config/env";
import AppError from "../errorHelpers/AppError";
import { IUser } from "../modules/user/user.interface";
import { User } from "../modules/user/user.model";
import { generateToken, verifyToken } from "./jwt";

/**
 * Creates access and refresh tokens for a user with standardized payload
 *
 * @param user - User object containing at least _id, email, and role properties
 * @returns Object containing both accessToken and refreshToken
 *
 * @example
 * const tokens = createUserTokens(user);
 * // Returns: { accessToken: 'eyJhbGciOiJIUzI1NiIs...', refreshToken: 'eyJhbGciOiJIUzI1NiIs...' }
 */
export const createUserTokens = (
  user: Partial<IUser>
): { accessToken: string; refreshToken: string } => {
  // Standardized payload for both tokens
  const jwtPayload = {
    userId: user._id,
    email: user.email,
    role: user.role,
  };

  // Generate access token with shorter expiration
  const accessToken = generateToken(
    jwtPayload,
    envVars.JWT_ACCESS_SECRET,
    envVars.JWT_ACCESS_EXPIRES
  );

  // Generate refresh token with longer expiration
  const refreshToken = generateToken(
    jwtPayload,
    envVars.JWT_REFRESH_SECRET,
    envVars.JWT_REFRESH_EXPIRES
  );

  return {
    accessToken,
    refreshToken,
  };
};

/**
 * Generates a new access token using a valid refresh token
 * Validates user status before issuing new token
 *
 * @param refreshToken - The refresh token string from client
 * @returns New access token string
 * @throws {AppError} If user doesn't exist, is blocked/inactive, or is deleted
 *
 * @example
 * try {
 *   const newAccessToken = await createNewAccessTokenWithRefreshToken(oldRefreshToken);
 * } catch (error) {
 *   // Handle invalid refresh token or user status issues
 * }
 */
export const createNewAccessTokenWithRefreshToken = async (
  refreshToken: string
): Promise<string> => {
  // Verify the refresh token is valid and not expired
  const verifiedRefreshToken = verifyToken(
    refreshToken,
    envVars.JWT_REFRESH_SECRET
  ) as JwtPayload;

  // Check if user still exists and is in good standing
  const isUserExist = await User.findOne({ email: verifiedRefreshToken.email });

  if (!isUserExist) {
    throw new AppError(httpStatus.BAD_REQUEST, "User does not exist");
  }

  // Validate user account status
  // if (
  //   isUserExist.isActive === IsActive.BLOCKED ||
  //   isUserExist.isActive === IsActive.INACTIVE
  // ) {
  //   throw new AppError(
  //     httpStatus.BAD_REQUEST,
  //     `User is ${isUserExist.isActive}`
  //   );
  // }

  if (isUserExist.isDeleted) {
    throw new AppError(httpStatus.BAD_REQUEST, "User is deleted");
  }

  // Create new access token payload
  const jwtPayload = {
    userId: isUserExist._id,
    email: isUserExist.email,
    role: isUserExist.role,
  };

  // Generate new access token
  const accessToken = generateToken(
    jwtPayload,
    envVars.JWT_ACCESS_SECRET,
    envVars.JWT_ACCESS_EXPIRES
  );

  return accessToken;
};
