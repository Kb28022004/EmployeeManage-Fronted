import React, { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { styled } from "@mui/material";

import firstIcon from "../assets/Home-1.svg";
import eightIcom from "../assets/Group 1144.svg";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

const EmployeeDashboard = () => {
  const [openSidebar, setOpenSidebar] = useState(true);
  const navigate = useNavigate();

  /* ---------- LOGOUT ---------- */
  const handleLogout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("userDetails");
    navigate("/login", { replace: true });
  };

  const dashboardItems = [
    {
      title: "Dashboard",
      icon: firstIcon,
      navigate: "dashboard",
    },
    {
      title: "Employee",
      icon: eightIcom,
      navigate: "employee-details",
    },
    {
      title: "Logout",
      icon: eightIcom,
      action: handleLogout, // 👈 important
    },
  ];

  return (
    <DashboardMainContainer>
      <Sidebar
        dashboardItems={dashboardItems}
        openSidebar={openSidebar}
        setOpenSidebar={setOpenSidebar}
      />

      <ContentWrapper>
        <Header
          openSidebar={openSidebar}
          setOpenSidebar={setOpenSidebar}
          content="ADMIN +"
          to="/employee/profile"
        />

        <Outlet context={{ openSidebar, setOpenSidebar }} />
      </ContentWrapper>
    </DashboardMainContainer>
  );
};

export default EmployeeDashboard;

/* ---------- styles unchanged ---------- */


const DashboardMainContainer = styled("div")`
  display: flex;
  height: auto;

  @media(max-width:600px){
  width:100vw
  }
`;

const ContentWrapper = styled("div")`
  flex: 1;
  display: flex;
  flex-direction: column;
`;
