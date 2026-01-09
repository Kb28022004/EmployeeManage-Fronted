import { useRoutes } from "react-router-dom";
import LandingPage from "../pages/LandingPage";
import Login from "../pages/auth/Login";


import EmployeeLayout from "../dashboard/EmployeeDashboard";
import EmployeeDashboard from "../pages/employee/Dashboard";
import EmployeeList from "../pages/employee/employee/EmployeeList";


import {
  GuestOnly,
  RequireAuth,
  RequireAuthentication,
} from "./ProtectedRoute";
import AddEmployee from "../pages/employee/employee/AddEmployee";
import EditEmployee from "../pages/employee/employee/EditEmployee";

const AppRoute = () => {
  return useRoutes([
    { path: "/", element: <LandingPage /> },

    /* ---------- GUEST ROUTES ---------- */
    {
      path: "/login",
      element: (
        <GuestOnly>
          <Login />
        </GuestOnly>
      ),
    },
    
   
    

    /* ---------- EMPLOYEE ROUTES ---------- */
    {
      path: "/employee",
      element: (
        <RequireAuthentication>
          <EmployeeLayout />
        </RequireAuthentication>
      ),
      children: [
        {
          path: "dashboard",
          element: (
            <RequireAuth allowedRoles={["admin"]}>
              <EmployeeDashboard />
            </RequireAuth>
          ),
        },
        {
          path: "employee-details",
          element: (
            <RequireAuth allowedRoles={["admin"]}>
              <EmployeeList />
            </RequireAuth>
          ),
        },
       
        {
          path: "add-employee",
          element: (
            <RequireAuth allowedRoles={["admin"]}>
              <AddEmployee />
            </RequireAuth>
          ),
        },
        {
          path: "edit-employee/:id",
          element: (
            <RequireAuth allowedRoles={["admin"]}>
              <EditEmployee />
            </RequireAuth>
          ),
        },
        
       
      ],
    },
  ]);
};

export default AppRoute;
