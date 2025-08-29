import { Router } from "express";
import { checkAuth } from "../../middlewares/checkAuth";
import { Role } from "../user/user.interface";
import { AuthControllers } from "./auth.controller";
import { validateRequest } from "../../middlewares/validateRequest";
import { AuthValidatorSchemas } from "./auth.validator";

const router = Router();

router.post(
  "/register",
  validateRequest(AuthValidatorSchemas.registerUserSchema),
  AuthControllers.registerUser
);
router.post(
  "/login",
  validateRequest(AuthValidatorSchemas.loginUserSchema),
  AuthControllers.credentialsLogin
);
router.post("/refresh-token", AuthControllers.getNewAccessToken);
router.post("/logout", AuthControllers.logout);
router.post(
  "/change-password",
  validateRequest(AuthValidatorSchemas.changePasswordSchema),
  checkAuth(...Object.values(Role)),
  AuthControllers.changePassword
);

router.post(
  "/forgot-password",
  validateRequest(AuthValidatorSchemas.forgetPasswordSchema),
  AuthControllers.forgotPassword
);
router.post(
  "/reset-password",
  validateRequest(AuthValidatorSchemas.resetPasswordSchema),
  checkAuth(...Object.values(Role)),
  AuthControllers.resetPassword
);

export const AuthRoutes = router;
