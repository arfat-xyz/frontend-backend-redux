import { createBrowserRouter } from "react-router";
import App from "./App";
import Home from "./components/page/Home";
import About from "./components/page/About";
import SingleBlogs from "./components/page/SingleBlogs";
import { Counter } from "./components/page/Counter";
import { AuthLayer } from "./layout/authLayout";
import { LoginForm } from "./components/page/Login";
import { RegisterForm } from "./components/page/Register";
import UserDashboard from "./layout/UserDashboard";
import PublicLayout from "./layout/PublicLayout";
import DashboardLayout from "./layout/DashboardLayout";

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
    ],
  },
  {
    path: "/user",
    Component: DashboardLayout,
    children: [
      {
        path: "dashboard",
        Component: UserDashboard,
      },
    ],
  },
]);
