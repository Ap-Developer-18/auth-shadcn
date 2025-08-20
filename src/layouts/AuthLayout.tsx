import { Outlet } from "react-router-dom";

const AuthLayout = () => {
  return (
    <div>
      <div className="auth-layout">
        <Outlet />
      </div>
    </div>
  );
};

export default AuthLayout;
