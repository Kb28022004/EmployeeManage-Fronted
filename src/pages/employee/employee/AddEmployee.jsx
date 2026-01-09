import { Alert, Snackbar, styled } from "@mui/material";
import { useMemo, useState } from "react";
import * as Yup from "yup";
import PageTopContent from "../../../components/PageTopContent";
import DynamicForm from "../../../components/DynamicForm";
import ErrorAndSuccessUseEffect from "../../../components/ErrorAndSuccessUseEffect";
import Breadcrumps from "../../../components/Breadcrumps";
import { useLocation } from "react-router-dom";
import formatBreadcrumb from "../../../helper/FormateBreadCrump";
import { State } from "country-state-city";
import { useCreateNewEmployeeMutation } from "../../../feature/api/employeeApi";

const AddEmployee = () => {
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const [
    createNewEmployee,
    { data, isLoading, isSuccess, isError },
  ] = useCreateNewEmployeeMutation();

  const location = useLocation();
  const finalBread = formatBreadcrumb(location.pathname.split("/").pop());

  /* ================= INDIAN STATES ================= */
  const indianStates = useMemo(() => {
    return State.getStatesOfCountry("IN").map((state) => ({
      label: state.name,
      value: state.isoCode,
    }));
  }, []);

  /* ================= FORM FIELDS ================= */
  const formList = useMemo(() => {
    return [
      {
        label: "Full Name",
        placeholder: "Enter Full Name",
        name: "fullName",
      },
      {
        label: "Gender",
        name: "gender",
        type: "select",
        options: [
          { label: "Male", value: "male" },
          { label: "Female", value: "female" },
          { label: "Other", value: "other" },
        ],
      },
      {
        label: "Date of Birth",
        name: "dob",
        type: "date",
      },
      {
        label: "Profile Image",
        name: "profileImage",
        type: "file",
      },
      {
        label: "State",
        name: "state",
        type: "select",
        options: indianStates,
      },
      {
        label: "Active Status",
        name: "isActive",
        type: "switch",
      },
    ];
  }, [indianStates]);

  /* ================= INITIAL VALUES ================= */
  const initialValues = {
    fullName: "",
    gender: "",
    dob: "",
    profileImage: null,
    state: "",
    isActive: true,
  };

  /* ================= VALIDATION ================= */
  const validationSchema = Yup.object({
    fullName: Yup.string().required("Full Name is required"),
    gender: Yup.string().required("Gender is required"),
    dob: Yup.date()
      .required("Date of Birth is required")
      .max(new Date(), "DOB cannot be in the future"),
    state: Yup.string().required("State is required"),
    isActive: Yup.boolean(),
  });

  /* ================= SUBMIT ================= */
  const handleSubmit = async (values) => {
    try {
      const formData = new FormData();

      formData.append("fullName", values.fullName);
      formData.append("gender", values.gender);
      formData.append("dob", values.dob);
      formData.append("state", values.state);
      formData.append("isActive", values.isActive);

      if (values.profileImage) {
        formData.append("profileImage", values.profileImage); // 🔥 IMPORTANT
      }

      await createNewEmployee(formData).unwrap();
    } catch (error) {
      console.error("Create employee error:", error);
    }
  };

  const handleCloseSnackbar = () =>
    setSnackbar((prev) => ({ ...prev, open: false }));

  return (
    <AddEmployeeMainContainer>
      <Breadcrumps
        toHome="/employee/dashboard"
        bread="Employee"
        finalBread={finalBread}
      />

      <PageTopContent title="Add New Employee" />

      <DynamicForm
        handleSubmit={handleSubmit}
        formList={formList}
        initialValues={initialValues}
        validationSchema={validationSchema}
        actionButtonText="Add Employee"
        texting="Adding"
        isLoading={isLoading}
      />

      <ErrorAndSuccessUseEffect
        setSnackbar={setSnackbar}
        whereToNavigate="/employee/employee-details"
        isError={isError}
        isSuccess={isSuccess}
        data={data}
      />

      {snackbar.open && (
        <Snackbar
          open={snackbar.open}
          autoHideDuration={4000}
          onClose={handleCloseSnackbar}
          anchorOrigin={{ vertical: "top", horizontal: "right" }}
        >
          <Alert
            onClose={handleCloseSnackbar}
            variant="filled"
            severity={snackbar.severity}
            sx={{ width: "100%", color: "#fff" }}
          >
            {snackbar.message}
          </Alert>
        </Snackbar>
      )}
    </AddEmployeeMainContainer>
  );
};

export default AddEmployee;

/* ================= STYLES (UNCHANGED) ================= */
const AddEmployeeMainContainer = styled("div")({
  width: "100%",
  height: "auto",
  display: "flex",
  flexDirection: "column",
  gap: "25px",
  padding: "40px",
});
