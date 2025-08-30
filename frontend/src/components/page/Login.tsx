"use client";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Loader2, Mail, Lock } from "lucide-react";
import { useNavigate } from "react-router";
import { emailValidator, stringValidator } from "@/validators";
import { useEffect } from "react";
import { useLoginMutation } from "@/redux/auth/userApiSlice";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { getErrorMessage } from "@/utils/errorHandling";
import { setCredentials } from "@/redux/auth/authSlice";
import toast from "react-hot-toast";

// ✅ Yup schema
const loginSchema = yup.object({
  email: emailValidator("Email")
    .email("Please enter a valid email")
    .required("Email is required")
    .max(255, "Email must be less than 255 characters"),
  password: stringValidator("Password")
    .required("Password is required")
    .min(6, "Password must be at least 6 characters"),
});

type LoginFormInputs = yup.InferType<typeof loginSchema>;

export function LoginForm() {
  const navigate = useNavigate();
  const { userInfo } = useAppSelector((state) => state.auth);

  // ✅ RTK Query mutation hook
  const [login, { isError, isLoading, isSuccess, error }] = useLoginMutation();
  const dispatch = useAppDispatch();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm<LoginFormInputs>({
    resolver: yupResolver(loginSchema),
  });
  useEffect(() => {
    if (userInfo?.id) {
      navigate("/");
    }
  }, [userInfo, navigate]);

  // ✅ Submit handler
  const onSubmit = async (data: LoginFormInputs) => {
    try {
      const result = await login(data).unwrap(); // unwrap to get success/error
      toast.success(result?.message);
      dispatch(setCredentials(result?.data?.user));
    } catch (err) {
      console.error("Login failed:", err);
      setError("root", { message: "Invalid email or password" });
    }
  };

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl font-bold text-center">
          Welcome back
        </CardTitle>
        <CardDescription className="text-center">
          Enter your credentials to access your account
        </CardDescription>
      </CardHeader>

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <CardContent className="space-y-4">
          {/* Global Error */}
          {(errors.root || isError) && (
            <Alert variant="destructive">
              <AlertDescription>
                {errors?.root?.message ||
                  getErrorMessage(error) ||
                  "Invalid email or password"}
              </AlertDescription>
            </Alert>
          )}

          {/* Email Field */}
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                {...register("email")}
                className="pl-10"
                disabled={isLoading}
              />
            </div>
            {errors.email && (
              <p className="text-sm text-red-500">{errors.email.message}</p>
            )}
          </div>

          {/* Password Field */}
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                {...register("password")}
                className="pl-10"
                disabled={isLoading}
              />
            </div>
            {errors.password && (
              <p className="text-sm text-red-500">{errors.password.message}</p>
            )}
          </div>
        </CardContent>

        <CardFooter className="flex flex-col space-y-4">
          {/* Submit Button */}
          <Button type="submit" className="w-full mt-4" disabled={isLoading}>
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Signing in...
              </>
            ) : (
              "Sign in"
            )}
          </Button>

          {/* Register Redirect */}
          <div className="text-center text-sm">
            <span className="text-muted-foreground">
              Don&apos;t have an account?{" "}
            </span>
            <Button
              type="button"
              variant="link"
              className="p-0 h-auto font-semibold"
              onClick={() => navigate(`/register`)}
              disabled={isLoading}
            >
              Sign up
            </Button>
          </div>

          {/* Success Message */}
          {isSuccess && (
            <p className="text-sm text-green-600 text-center">
              Successfully logged in!
            </p>
          )}
        </CardFooter>
      </form>
    </Card>
  );
}
