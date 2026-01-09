import { Drawer, styled, useMediaQuery } from "@mui/material";
import WestIcon from "@mui/icons-material/West";
import employeeLogo from "../../public/employeeManagement.png";
import help from "../assets/Group (4).svg";
import { NavLink } from "react-router-dom";

const Sidebar = ({ openSidebar, setOpenSidebar, dashboardItems }) => {
  const isMobile = useMediaQuery("(max-width:1200px)");

  const userDetails = JSON.parse(localStorage.getItem("userDetails") || "{}");
  const loggedInUserRole = userDetails?.role;

  return (
    <>
      <DrawerSidebar
        open={openSidebar}
        onClose={() => setOpenSidebar(false)}
        variant={isMobile ? "temporary" : "permanent"}
        anchor="left"
        sx={{
          width: openSidebar ? 240 : 0,
          flexShrink: 0,
          transition: "width 0.6s ease",

          "& .MuiDrawer-paper": {
            width: openSidebar ? 240 : 0,
            boxSizing: "border-box",
            backgroundColor: "#194E7E",
          },
        }}
      >
        {isMobile ? (
          <LogoMobile>
            {/* <LogoImage src={employeeLogo} alt="Ebidgo Logo" /> */}
            <TitleAndIcon>Employee Management</TitleAndIcon>
            <WestIconStyle
              onClick={() => setOpenSidebar(false)}
              fontSize="large"
            />
          </LogoMobile>
        ) : (
          <LogoContainer>
            {openSidebar ? (
              <NavLink
                to={
                  loggedInUserRole === "admin"
                    ? "/employee/dashboard"
                    : "/login"
                }
              >
                {/* <LogoImage src={employeeLogo} alt="ebidgo logo" /> */}
                        <TitleAndIcons>Employee Management</TitleAndIcons>
              </NavLink>
            ) : (
              <ScrizaLogo alt="Blog Logo" />
            )}
          </LogoContainer>
        )}

        {dashboardItems.map((item, index) => {
          const hasSubItems = item.subItems?.length > 0;

          /* ---------- LOGOUT ITEM ---------- */
          if (item.action) {
            return (
              <Items
                as="div"
                key={index}
                openSidebar={openSidebar}
                onClick={item.action}
              >
                <TitleAndIcon openSidebar={openSidebar}>
                  <img src={item.icon} alt="" />
                  {openSidebar && <div>{item.title}</div>}
                </TitleAndIcon>
              </Items>
            );
          }

          /* ---------- NORMAL NAVIGATION ---------- */
          return (
            <div key={index}>
              <Items
                to={item.navigate}
                end={!hasSubItems}
                openSidebar={openSidebar}
                onClick={isMobile ? () => setOpenSidebar(false) : undefined}
              >
                <TitleAndIcon openSidebar={openSidebar}>
                  <img src={item.icon} alt="" />
                  {openSidebar && <div>{item.title}</div>}
                </TitleAndIcon>
              </Items>

              {hasSubItems && (
                <SubItemsContainer>
                  {item.subItems.map((sub, subIdx) => (
                    <SubItem
                      key={subIdx}
                      to={sub.navigate}
                      className={({ isActive }) =>
                        isActive ? "active" : ""
                      }
                    >
                      {openSidebar && sub.icon}
                      {openSidebar && <div>{sub.subTitle}</div>}
                    </SubItem>
                  ))}
                </SubItemsContainer>
              )}
            </div>
          );
        })}

        <img style={{ marginTop: "30px" }} src={help} alt="" />
      </DrawerSidebar>
    </>
  );
};

export default Sidebar;

/* ---------------- STYLES (100% UNCHANGED BELOW) ---------------- */

const DrawerSidebar = styled(Drawer)`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
`;

const LogoContainer = styled("div")`
  height: 100px;
  height: 120px;
  display: grid;
  place-items: center;
  position: sticky;
  background-color: #194e7e;
  border-bottom: 1px solid #ffffff;
  top: 0;
  z-index: 1;
  padding: 40px;
`;

const LogoImage = styled("img")`
  width: 100%;
  margint-bottom:30px
`;

const ScrizaLogo = styled("img")``;

const StyledNavLink = styled(NavLink)`
  width: 100%;
  font: 400 15px "Mulish";
  display: flex;
  flex-direction: ${(props) => (props.openSidebar ? "row" : "column")};
  justify-content: flex-start;
  align-items: center;
  height: ${(props) => (props.openSidebar ? "50px" : "60px")};
  text-decoration: none;
  color: #ffffff;
  padding-left: 26px;
  padding-top: 40px;

  &.active {
    border-radius: 5px;
    color: #ff914d;

    &:hover {
      color: rgb(243, 235, 236);
    }
  }

  &:hover {
    color: #ff914d;
  }
`;

const Items = ({ to, end, children, ...rest }) => (
  <StyledNavLink to={to} end={end} {...rest}>
    {children}
  </StyledNavLink>
);

const TitleAndIcon = styled("div")`
  display: flex;
  align-items: center;
  gap: 15px;
  padding-right: 16px;
`;

const TitleAndIcons = styled("p")`
width:100%;
  color:#fff;
  font-size:20px

`;

const SubItemsContainer = styled("div")`
  display: flex;
  flex-direction: column;
  padding: 20px 0 0 60px;
`;

const SubItem = styled(NavLink)`
  display: flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
  border: none;
  color: #fff;
  font-size: 15px;
  font-weight: 400;
  font-family: "Manrope";
  padding: 6px 6px;

  &.active {
    color: #8cc7fe;
  }

  &:hover {
    color: #8cc7fe;
  }
`;

const LogoMobile = styled("div")`
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 0.1px solid black;
  position: sticky;
  top: 0;
  z-index: 1;
  background-color: #194e7e;
  padding: 10px;
`;

const WestIconStyle = styled(WestIcon)`
  color: rgb(231, 231, 231);
  margin-right: 13px;
`;
