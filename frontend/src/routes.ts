import { createBrowserRouter } from "react-router";
import Home from "./components/page/Home";
import About from "./components/page/About";
import SingleBlogs from "./components/page/SingleBlogs";
import { Counter } from "./components/page/Counter";
import { LoginForm } from "./components/page/Login";
import { RegisterForm } from "./components/page/Register";
import PublicLayout from "./layout/PublicLayout";
import DashboardLayout from "./components/dashboard/DashboardLayout";
import Profile from "./components/page/user/Profile";
import Dashboard from "./components/page/user/Dashboard";
import { ForgotPasswordForm } from "./components/page/ForgetPassword";
import { ResetPasswordForm } from "./components/page/ResetPassword";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: PublicLayout,
    children: [
      { index: true, Component: Home },
      { path: "about", Component: About },
      { path: "counter", Component: Counter },

      {
        path: "blogs/:slug",
        // loader: async ({ params }) => {
        //   const res = await fetch(
        //     `https://api.example.com/blogs/${params.slug}`
        //   );
        //   if (!res.ok) throw new Error("Blog not found");
        //   return res.json(); // data available in component
        // },
        action: async ({ request, params }) => {
          const formData = await request.formData();
          const title = formData.get("title");
          console.log({ title, params });
          // await fetch(`https://api.example.com/blogs/${params.slug}`, {
          //   method: "PATCH",
          //   body: JSON.stringify({ title }),
          // });
          return { success: true }; // optional
        },
        Component: SingleBlogs,
      },
      {
        path: "/login",
        Component: LoginForm,
      },
      {
        path: "/register",
        Component: RegisterForm,
      },
      {
        path: "/forget-password",
        Component: ForgotPasswordForm,
      },
      {
        path: "/reset-password",
        Component: ResetPasswordForm,
      },
    ],
  },
  {
    path: "/user",
    Component: DashboardLayout,
    children: [
      {
        path: "dashboard",
        Component: Dashboard,
      },
      {
        path: "profile",
        Component: Profile,
      },
    ],
  },
]);
