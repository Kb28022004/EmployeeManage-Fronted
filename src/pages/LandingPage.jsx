import { Button, styled } from "@mui/material";
import ebidgoLogo from "../assets/OBJECTS (2).svg";
import { NavLink } from "react-router-dom";

const LandingPage = () => {
  return (
    <LandingPageMainContainer>
      <img src={ebidgoLogo} alt="ebidgo" />
      <WelcomeText>
        Welcome to <EbidgoSpan> Employee</EbidgoSpan> Management System
      </WelcomeText>
    
        <LandingPageButton component={NavLink} to="/login">
          Employee Login
        </LandingPageButton>
       
   
    </LandingPageMainContainer>
  );
};

export default LandingPage;

const LandingPageMainContainer = styled("div")`
  width: 100vw;
  height: 100vh;
  display: flex;
  flex-direction: column;
  gap: 30px;
  align-items: center;
  justify-content: center;
  background-color: #194e7e;
  color: #ffffff;

  @media (max-width: 600px) {
    width: 100%;
    padding: 20px;
  }
`;


const WelcomeText = styled("p")`
  font-size: 28px;
  font-weight: 400;
  line-height: 100%;
  text-align: center;

  @media (max-width: 600px) {
    font-size: 30px;
    width: 100%;
  }
`;
const EbidgoSpan = styled("span")`
  font-size: 28px;
  font-weight: 700;
  line-height: 100%;
  color: #ff914d;

  @media (max-width: 600px) {
    font-size: 30px;
    width: 100%;
  }
`;


const LandingPageButton = styled(Button)`
  width: 235px;
  height: 45px;
  background-color: #f4f4f4;
  color: #194e7e;
  font-size: 16px;
  font-weight: 700;
  line-height: 18px;

  text-transform: capitalize;
  transition: transform 0.5s ease;

  &:hover {
    transform: scale(1.1);
  }
  @media (max-width: 1200px) {
    font-size: 12px;
    text-align: center;
  }

  @media (max-width: 600px) {
    font-size: 12px;
    text-align: center;
  }
`;
