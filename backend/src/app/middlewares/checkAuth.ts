import { NextFunction, Request, Response } from "express";
import httpStatus from "http-status-codes";
import { JwtPayload } from "jsonwebtoken";
import { envVars } from "../config/env";
import AppError from "../errorHelpers/AppError";
import { IsActive } from "../modules/user/user.interface";
import { User } from "../modules/user/user.model";
import { verifyToken } from "../utils/jwt";

/**
 * Authentication and Authorization middleware for Express routes
 * Verifies JWT token, checks user status, and validates role permissions
 *
 * @param authRoles - Array of role strings that are allowed to access the route
 * @returns Express middleware function that protects routes based on authentication and authorization
 */
export const checkAuth =
  (...authRoles: string[]) =>
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      // Extract access token from Authorization header
      const accessToken = req.headers.authorization;

      // Check if token exists in request headers
      if (!accessToken) {
        throw new AppError(403, "No Token Received");
      }

      // Verify the JWT token using the access secret from environment variables
      const verifiedToken = verifyToken(
        accessToken,
        envVars.JWT_ACCESS_SECRET
      ) as JwtPayload;

      // Check if user exists in database using email from token
      const isUserExist = await User.findOne({ email: verifiedToken.email });

      // Validate user existence
      if (!isUserExist) {
        throw new AppError(httpStatus.BAD_REQUEST, "User does not exist");
      }

      // Check if user account is verified
      if (!isUserExist.isVerified) {
        throw new AppError(httpStatus.BAD_REQUEST, "User is not verified");
      }

      // Check if user account is active (not blocked or inactive)
      if (
        isUserExist.isActive === IsActive.BLOCKED ||
        isUserExist.isActive === IsActive.INACTIVE
      ) {
        throw new AppError(
          httpStatus.BAD_REQUEST,
          `User is ${isUserExist.isActive}`
        );
      }

      // Check if user account is soft-deleted
      if (isUserExist.isDeleted) {
        throw new AppError(httpStatus.BAD_REQUEST, "User is deleted");
      }

      // Authorization check - verify user role has permission to access this route
      if (!authRoles.includes(verifiedToken.role)) {
        throw new AppError(403, "You are not permitted to view this route!!!");
      }

      // Attach verified user information to request object for use in subsequent middleware/controllers
      req.user = verifiedToken;

      // Proceed to the next middleware/controller
      next();
    } catch (error) {
      // Log any errors that occur during authentication/authorization
      console.log("JWT authentication error", error);

      // Pass error to Express error handling middleware
      next(error);
    }
  };
