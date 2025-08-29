import { createBrowserRouter } from "react-router";
import App from "./App";
import Home from "./page/Home";
import About from "./page/About";
import SingleBlogs from "./page/SingleBlogs";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      { index: true, Component: Home },
      { path: "about", Component: About },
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
    ],
  },
]);
