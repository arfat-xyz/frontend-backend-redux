import { Outlet } from "react-router";

const PublicLayout = () => {
  return (
    <div className="container px-2.5 md:px-0 mx-auto">
      <Outlet />
    </div>
  );
};

export default PublicLayout;
