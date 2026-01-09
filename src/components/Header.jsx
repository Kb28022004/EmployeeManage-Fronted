import { IconButton, styled, Typography, Menu, MenuItem, Avatar } from "@mui/material";
import MenuOutlinedIcon from "@mui/icons-material/MenuOutlined";
import NotificationsOutlinedIcon from "@mui/icons-material/NotificationsOutlined";
import KeyboardArrowDownOutlinedIcon from "@mui/icons-material/KeyboardArrowDownOutlined";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";
import profileImage from "../assets/Rectangle 4.svg";
import { useEffect, useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { useLogoutMutation } from "../feature/api/authApi";
import toast from "react-hot-toast";

const Header = ({ setOpenSidebar, openSidebar, to, isDashboard }) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  const userDetails = JSON.parse(localStorage.getItem("userDetails"));
  const token = localStorage.getItem("authToken");

  const [logout, { data, isLoading, isError, isSuccess, error }] = useLogoutMutation();

  // ----------------------------
  // ✅ Detect dashboard type dynamically
  // ----------------------------
  const locationPath = location.pathname.split("/").filter(Boolean);
  const panelType = locationPath[0]; // e.g., "admin" | "vendor" | "branch"
  const lastPath = locationPath[locationPath.length - 1];

  let formattedLastPath = "";

  if (isDashboard && lastPath === "dashboard") {
    // show dashboard type (Admin / Vendor / Branch)
    formattedLastPath =
      panelType.charAt(0).toUpperCase() + panelType.slice(1) + " Dashboard";
  } else {
    // show normal path name
    formattedLastPath =
      lastPath.charAt(0).toUpperCase() +
      lastPath.slice(1).replaceAll("-", " ");
  }

  // ----------------------------
  //  Logout logic
  // ----------------------------
  const handleMouseLeave = () => {
    setAnchorEl(null);
  };

  const handleLogout = async () => {
    try {
      await logout({ token }).unwrap();
      localStorage.removeItem("authToken");
      localStorage.removeItem("userDetails");
      localStorage.removeItem("bidId");
      navigate("/login");
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (isError && error) {
      toast.error(error?.data?.message || error?.data?.error || "Something Went Wrong");
    }
    if (isSuccess && data) {
      toast.success(data?.message || "Logout Successfully from your account!");
    }
  }, [isError, error, data, isSuccess]);

  return (
    <HeaderMainContainer>
      <HeaderFirstSection>
        <IconButton>
          <MenuOutlinedIcon
            onClick={() => setOpenSidebar(!openSidebar)}
            sx={{ color: "#194E7E", fontSize: { xs: "medium", sm: "large" } }}
          />
        </IconButton>
        <Typography
          sx={{
            fontFamily: "Noto Sans",
            fontWeight: 700,
            fontSize: { xs: "20px", sm: "24px" },
            color: "#303030",
          }}
        >
          {formattedLastPath || "Dashboard"}
        </Typography>
      </HeaderFirstSection>

      <HeaderLastSection>
        
      

        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleMouseLeave}
          PaperProps={{
            elevation: 3,
            sx: {
              marginTop: "20px",
              backgroundColor: "#FFFFFF",
              border: "1px solid #DAE2DB",
              borderRadius: "10px",
              minWidth: 300,
              padding: "10px",
              display: "flex",
              flexDirection: "column",
              gap: "25px",
            },
          }}
        >
          <MenuItem component={NavLink} to={to} onClick={handleMouseLeave}>
            <PersonOutlineOutlinedIcon fontSize="small" style={{ color: "#194e7e" }} />
            <p>View Profile</p>
          </MenuItem>

          <MenuItem
            onClick={() => {
              handleLogout();
              handleMouseLeave();
            }}
          >
            <LogoutRoundedIcon fontSize="small" style={{ color: "#194e7e" }} />
            {isLoading ? "Please Wait ..." : "Logout"}
          </MenuItem>
        </Menu>
      </HeaderLastSection>
    </HeaderMainContainer>
  );
};

export default Header;

// ----------------------------
// Styled Components
// ----------------------------
const HeaderMainContainer = styled("div")`
  width: 100%;
  height: 110px;
  padding: 0 40px;
  display: flex;
  align-items: center;
  justify-content: space-between;

  @media (max-width: 1200px) {
    max-width: 100vw;
    padding: 0px;
  }

  @media (max-width: 600px) {
    width: 100vw;
    padding: 0px;
  }
`;

const HeaderFirstSection = styled("div")`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const HeaderLastSection = styled("div")`
  display: flex;
  align-items: center;
  gap: 30px;
`;

const LastSectionDiv = styled("div")`
  width: 100%;
  height: 60px;
  border-radius: 16px;
  display: flex;
  color: #fff;
  align-items: center;
  gap: 20px;
  justify-content: space-between;
  background-color: #194e7e;
  padding: 0 20px;

  @media (max-width: 600px) {
    width: 180px;
    margin-right: 20px;
  }
`;
