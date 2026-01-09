// Dashboard.jsx
import React from "react";
import {
  styled,
  CircularProgress,
  Box,
} from "@mui/material";
import SuperAdminDashboardCard from "../../components/SuperAdminDashboardCart";
import image1 from "../../assets/Vector (11).svg";
import image2 from "../../assets/Group 1186.svg";
import image3 from "../../assets/Group 1187.svg";
import {  useGetEmployeeDashboardDataQuery } from "../../feature/api/employeeApi";




const Dashboard = () => {

  const {data,isLoading}=useGetEmployeeDashboardDataQuery()

  const dashboardData=data?.dashboardData || {}



  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" height="80vh">
        <CircularProgress sx={{ color: "#194E7E" }} />
      </Box>
    );
  }




  return (
    <DashboardMainContainer>
      {/* Top Section */}
      <TopSection>
        <SuperAdminDashboardCard
          title="Total Employees"
          image={image1}
          number={dashboardData?.totalEmployees ?? 0}
        />
        <SuperAdminDashboardCard
          title="Active Employees"
          image={image2}
          number={dashboardData?.totalActiveEmployees ?? 0}
        />
        <SuperAdminDashboardCard
          title="In Active Employees"
          image={image3}
          number={dashboardData?.totalInActiveEmployees ?? 0}
        />
       
      </TopSection>

    
    </DashboardMainContainer>
  );
};

export default Dashboard;

/* ---------------- Styled Components ---------------- */

const DashboardMainContainer = styled("div")`
  width: 92%;
  background-color: #f6f8fb;
  min-height: 85vh;
  border-radius: 12px;
  padding: 24px;
  display: flex;
  margin: 18px auto;
  flex-direction: column;
  gap: 28px;

  @media (max-width: 600px) { width: 100vw; }
`;

const TopSection = styled("div")`
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
 @media (max-width: 600px) { flex-direction: column; }
`;

const LastSection = styled("div")`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 28px;
`;

const ChartsRow = styled("div")`
  display: flex;
  justify-content: space-between;
  gap: 20px;
 @media (max-width: 600px) { flex-direction: column; }
`;

const LeftColumn = styled("div")`
  flex: 1.2;
  min-width: 320px;
  display: flex;
  flex-direction: column;
  gap: 18px;
`;

const RightColumn = styled("div")`
  flex: 1.16;
  min-width: 360px;
  display: flex;
  flex-direction: column;
  gap: 18px;
`;

const ChartBox = styled("div")`
  background: #fff;
  padding: 18px;
  border-radius: 12px;
  min-height: 400px;
  box-shadow: 0 6px 18px rgba(15, 23, 42, 0.04);
  border: 1px solid rgba(16, 24, 40, 0.03);

  @media (max-width: 600px) { width: 320px; }
`;

const ChartBoxLarge = styled(ChartBox)`
  min-height: 400px;
  width: 520px;
  display: flex;
  flex-direction: column;
  gap: 32px;
`;

const NotificationsBox = styled("div")`
  background: #fff;
  width: 530px;
  height: 400px;
  padding: 18px;
  border-radius: 12px;
  box-shadow: 0 6px 18px rgba(15, 23, 42, 0.04);
  border: 1px solid rgba(16, 24, 40, 0.03);

    @media (max-width: 600px) { width: 320px; }
`;

const NotificationCard = styled("div")`
  padding: 12px;
  border-radius: 10px;
  margin-bottom: 12px;
  border-bottom: 1px solid #d7e7e5bf;
  overflow: hidden;
  overflow-x: auto;
`;


const NotificationTitle = styled("p")({
  font: "500 14px Noto Sans",
  color: "#000000",
});

const NotificationDescription = styled("p")({
  font: "400 13px Noto Sans",
  color: "#6b6b6b",
});

const NotificationDate = styled("p")({
  font: "400 12px Noto Sans",
  color: "#999999",
});

const NotificationBox = styled(Box)({
  width: "100%",
  display: "flex",
  flexDirection: "column",
  gap: "6px",
  height: "auto",
});
