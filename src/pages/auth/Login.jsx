import { CircularProgress, IconButton, styled } from "@mui/material";
import loginImage from "../../assets/loginImage.svg";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import VisibilityOffOutlinedIcon from "@mui/icons-material/VisibilityOffOutlined";
import AuthButton from "../../components/botton/AuthButton";
import { NavLink, useNavigate } from "react-router-dom";
import * as Yup from "yup";
import { useFormik } from "formik";
import { useLoginMutation } from "../../feature/api/authApi";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

const Login = () => {
  const [passwordType, setPasswordType] = useState("password");
  const [login, { data, isLoading, isError, error, isSuccess }] = useLoginMutation();
  const navigate = useNavigate();



  const employeeData=data?.data || {}

  console.log("employeeData",employeeData)

  // Validation Schema
  const validationSchema = Yup.object({
    email: Yup.string().email("Invalid email format").required("Email is required"),
    password: Yup.string().min(2, "Password must be at least 8 characters").required("Password is required"),
  });

  // Formik Configuration
  const formik = useFormik({
    initialValues: { email: "", password: "" },
    validationSchema,
    onSubmit: async (values) => {
      try {
        await login(values).unwrap();
      } catch (err) {
        console.error("Login failed:", err);
      }
    },
  });

  const { values, handleBlur, handleChange, touched, errors, resetForm } = formik;

  // Handle login response
  useEffect(() => {
    if (isError && error) {
      toast.error(
        error?.data?.errors?.[0] ||
          error?.data?.message ||
          "Something went wrong. Please try again."
      );
    }

    if (isSuccess && data) {

  
      const token = data?.token;
      const user = data?.user;
      toast.success(data?.message || "Logged in successfully!");
      resetForm();

      localStorage.setItem("authToken", token);
      localStorage.setItem("userDetails", JSON.stringify(user));

      const role = user?.role;
      console.log("User role →", role);

      setTimeout(() => {
        switch (role) {
          case "admin":
            navigate("/employee/dashboard", { replace: true });
            break;
         
        }
      }, 800);
    }
  }, [isError, error, isSuccess, data, navigate, resetForm]);

  return (
    <LoginMainContainer>
      <LeftImage src={loginImage} alt="ebidgo login" />
      <RightSideMainContainer>
        <LoginSection>
          <LoginSectionFirstContainer>
            <WelcomeBackText>Welcome back! 👋</WelcomeBackText>
            <LoginAccountText>Login to your account</LoginAccountText>
          </LoginSectionFirstContainer>

          <LoginForm onSubmit={formik.handleSubmit}>
            {/* Email */}
            <EmailSection>
              <LoginLabel>Email</LoginLabel>
              <LoginInput
                type="email"
                name="email"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Enter your email"
              />
              {touched.email && errors.email && <p className="validationError">{errors.email}</p>}
            </EmailSection>

            {/* Password */}
            <PasswordSection>
              <LoginLabel>Password</LoginLabel>
              <LoginInput
                type={passwordType}
                name="password"
                value={values.password}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Enter your password"
              />
              {touched.password && errors.password && <p className="validationError">{errors.password}</p>}

              <SeePassword onClick={() => setPasswordType(passwordType === "password" ? "text" : "password")}>
                {passwordType === "password" ? <VisibilityOutlinedIcon /> : <VisibilityOffOutlinedIcon />}
              </SeePassword>
            </PasswordSection>

            {/* Submit Button */}
            <AuthButton
              type="submit"
              text={
                isLoading ? (
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <CircularProgress sx={{ color: "#fff" }} size={20} /> Please Wait ...
                  </div>
                ) : (
                  "Login"
                )
              }
            />

            
          </LoginForm>
        </LoginSection>
      </RightSideMainContainer>
    </LoginMainContainer>
  );
};

export default Login;

/* ---------------- Styled Components ---------------- */

const LoginMainContainer = styled("div")`
  width: 100vw;
  height: 100vh;
  display: flex;
  gap: 20px;
  @media (max-width: 1200px) {
    flex-direction: column;
  }
`;

const LeftImage = styled("img")`
  @media (max-width: 1200px) {
    display: none;
  }
`;

const RightSideMainContainer = styled("div")`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const LoginSection = styled("div")`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 40px;
  background-color: #f8f9f9;
  padding: 60px;
  border-radius: 8px;
`;

const LoginSectionFirstContainer = styled("div")`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const WelcomeBackText = styled("p")`
  color: #333;
  font-size: 14px;
`;

const LoginAccountText = styled("p")`
  color: #333;
  font-size: 22px;
  font-weight: 700;
`;

const LoginForm = styled("form")`
  display: flex;
  flex-direction: column;
  gap: 25px;
`;

const EmailSection = styled("div")`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const PasswordSection = styled("div")`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const LoginInput = styled("input")`
  height: 40px;
  border-radius: 4px;
  border: 1px solid #e8e8e8;
  padding: 0 12px;
  font-size: 13px;
`;

const SeePassword = styled(IconButton)`
  position: absolute;
  top: 37px;
  right: 10px;
`;

const LoginLabel = styled("label")({
  display: "block",
  marginBottom: "6px",
  fontWeight: 600,
  color: "#333",
});