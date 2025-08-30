"use client";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { useForgetPasswordMutation } from "@/redux/auth/userApiSlice";
import { forgotPasswordSchema } from "@/validators/user";

type ForgotPasswordInputs = {
  email: string;
};

export function ForgotPasswordForm() {
  const navigate = useNavigate();
  const [forgotPassword, { isLoading }] = useForgetPasswordMutation();

  const form = useForm<ForgotPasswordInputs>({
    resolver: yupResolver(forgotPasswordSchema),
    defaultValues: { email: "" },
  });

  const onSubmit = async (data: ForgotPasswordInputs) => {
    try {
      await forgotPassword(data).unwrap();
      toast.success("Reset link sent! Check your email.");
      navigate("/login");
    } catch (err: any) {
      toast.error(err?.data?.message || "Failed to send reset link");
    }
  };

  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Forgot Password</CardTitle>
          <CardDescription>
            Enter your email to receive reset instructions
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input placeholder="you@example.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit" disabled={isLoading} className="w-full">
                Send Reset Link
              </Button>

              {/* Back to Login Link */}
              <div className="text-center text-sm mt-2">
                <Button
                  type="button"
                  variant="link"
                  onClick={() => navigate("/login")}
                  disabled={isLoading}
                  className="p-0 h-auto font-semibold"
                >
                  Back to Login
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
