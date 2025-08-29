/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { NextFunction, Request, Response } from "express";
import httpStatus from "http-status-codes";
import { JwtPayload } from "jsonwebtoken";
import { envVars } from "../../config/env";
import AppError from "../../errorHelpers/AppError";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import { setAuthCookie } from "../../utils/setCookie";
import { AuthServices } from "./auth.service";

const credentialsLogin = catchAsync(async (req: Request, res: Response) => {
  const { accessToken, refreshToken, ...loginInfo } =
    await AuthServices.credentialsLogin(req.body);

  // Set cookies
  res.cookie("accessToken", accessToken, {
    httpOnly: true,
    secure: envVars.NODE_ENV !== "development",
  });
  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    secure: envVars.NODE_ENV !== "development",
  });

  // Prepare data for response
  const data: Record<string, unknown> = { ...loginInfo };
  if (envVars.NODE_ENV === "development") {
    data.accessToken = accessToken;
    data.refreshToken = refreshToken;
  }

  sendResponse(res, {
    success: true,
    statusCode: httpStatus.OK,
    message: "Login Successfully",
    data,
  });
});

const getNewAccessToken = catchAsync(async (req: Request, res: Response) => {
  const refreshToken = req.cookies.refreshToken;
  if (!refreshToken) {
    throw new AppError(
      httpStatus.BAD_REQUEST,
      "No refresh token recieved from cookies"
    );
  }
  const tokenInfo = await AuthServices.getNewAccessToken(
    refreshToken as string
  );

  // res.cookie("accessToken", tokenInfo.accessToken, {
  //     httpOnly: true,
  //     secure: false
  // })

  setAuthCookie(res, tokenInfo);

  sendResponse(res, {
    success: true,
    statusCode: httpStatus.OK,
    message: "New Access Token Retrived Successfully",
    data: tokenInfo,
  });
});
const logout = catchAsync(async (_req: Request, res: Response) => {
  res.clearCookie("accessToken", {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
  });
  res.clearCookie("refreshToken", {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
  });

  sendResponse(res, {
    success: true,
    statusCode: httpStatus.OK,
    message: "User Logged Out Successfully",
    data: null,
  });
});
const changePassword = catchAsync(async (req: Request, res: Response) => {
  const newPassword = req.body.newPassword;
  const oldPassword = req.body.oldPassword;
  const decodedToken = req.user;

  await AuthServices.changePassword(
    oldPassword,
    newPassword,
    decodedToken as JwtPayload
  );

  sendResponse(res, {
    success: true,
    statusCode: httpStatus.OK,
    message: "Password Changed Successfully",
    data: null,
  });
});
const resetPassword = catchAsync(async (req: Request, res: Response) => {
  const decodedToken = req.user;
  const result = await AuthServices.resetPassword(
    req.body,
    decodedToken as JwtPayload
  );
  console.log(envVars.NODE_ENV !== "development", result);

  sendResponse(res, {
    success: true,
    statusCode: httpStatus.OK,
    message: "Password Changed Successfully",
    data: envVars.NODE_ENV !== "development" ? null : result,
  });
});
const forgotPassword = catchAsync(async (req: Request, res: Response) => {
  const { email } = req.body;

  const result = await AuthServices.forgotPassword(email);

  sendResponse(res, {
    success: true,
    statusCode: httpStatus.OK,
    message: "Email Sent Successfully",
    data: envVars.NODE_ENV !== "development" ? null : result,
  });
});
const registerUser = catchAsync(async (req: Request, res: Response) => {
  const { accessToken, refreshToken, ...loginInfo } =
    await AuthServices.registerUser(req.body);

  res.cookie("accessToken", refreshToken, {
    httpOnly: true,
    secure: envVars.NODE_ENV !== "development",
  });
  res.cookie("refreshToken", accessToken, {
    httpOnly: true,
    secure: envVars.NODE_ENV !== "development",
  });
  sendResponse(res, {
    success: true,
    statusCode: httpStatus.OK,
    message: "User registered Successfully",
    data: loginInfo,
  });
});

export const AuthControllers = {
  credentialsLogin,
  getNewAccessToken,
  logout,
  resetPassword,
  forgotPassword,
  changePassword,
  registerUser,
};
