import { Alert, Snackbar, styled, CircularProgress } from "@mui/material";
import { useMemo, useState } from "react";
import * as Yup from "yup";
import PageTopContent from "../../../components/PageTopContent";
import DynamicForm from "../../../components/DynamicForm";
import ErrorAndSuccessUseEffect from "../../../components/ErrorAndSuccessUseEffect";
import Breadcrumps from "../../../components/Breadcrumps";
import { useLocation, useParams } from "react-router-dom";
import formatBreadcrumb from "../../../helper/FormateBreadCrump";
import { State } from "country-state-city";
import {
  useEditEmployeeMutation,
  useGetSingleEmployeeDataQuery,
} from "../../../feature/api/employeeApi";

const EditEmployee = () => {
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const { id } = useParams();

  const {
    data: employeeRes,
    isFetching,
    isLoading: isEmployeeLoading,
  } = useGetSingleEmployeeDataQuery(id, { skip: !id });

  const employee = employeeRes?.data;

  const [editEmployee, { data, isLoading, isSuccess, isError }] =
    useEditEmployeeMutation();

  const location = useLocation();
  const finalBread = formatBreadcrumb(location.pathname.split("/").pop());

  /* ================= INDIAN STATES ================= */
  const indianStates = useMemo(
    () =>
      State.getStatesOfCountry("IN").map((state) => ({
        label: state.name,
        value: state.isoCode,
      })),
    []
  );

  /* ================= FORM FIELDS ================= */
  const formList = useMemo(
    () => [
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
    ],
    [indianStates]
  );

  /* ================= INITIAL VALUES ================= */
  const initialValues = useMemo(
    () => ({
      fullName: employee?.fullName || "",
      gender: employee?.gender || "",
      dob: employee?.dob ? employee.dob.split("T")[0] : "",
      profileImage: null,
      state: employee?.state || "",
      isActive: employee?.isActive ?? true,
    }),
    [employee]
  );

  /* ================= VALIDATION ================= */
  const validationSchema = Yup.object({
    dob: Yup.date().max(new Date(), "DOB cannot be in the future"),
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

      if (values.profileImage instanceof File) {
        formData.append("profileImage", values.profileImage);
      }

      await editEmployee({ id, values: formData }).unwrap();
    } catch (error) {
      console.error("Edit employee failed:", error);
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

      <PageTopContent title="Edit Employee" />

      {/* ===== Loader while fetching data ===== */}
      {(isFetching || isEmployeeLoading) && (
        <LoaderWrapper>
          <CircularProgress />
        </LoaderWrapper>
      )}

      {/* ===== Render form only when data is ready ===== */}
      {!isFetching && employee && (
        <DynamicForm
          handleSubmit={handleSubmit}
          formList={formList}
          initialValues={initialValues}
          validationSchema={validationSchema}
          actionButtonText="Update"
          texting="Updating"
          isLoading={isLoading}
        />
      )}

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

export default EditEmployee;

/* ================= STYLES ================= */
const AddEmployeeMainContainer = styled("div")({
  width: "100%",
  height: "auto",
  display: "flex",
  flexDirection: "column",
  gap: "25px",
  padding: "40px",
});

const LoaderWrapper = styled("div")({
  width: "100%",
  minHeight: "300px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
});
