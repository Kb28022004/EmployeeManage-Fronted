import {
  Pagination,
  Paper,
  styled,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  CircularProgress,
  MenuItem,
  Select,
  Avatar,
} from "@mui/material";
import Breadcrumps from "../../../components/Breadcrumps";
import { NavLink, useLocation, useOutletContext } from "react-router-dom";
import formatBreadcrumb from "../../../helper/FormateBreadCrump";
import DepartmentalUsesButton from "../../../components/botton/DepartmentalUsesButton";
import { useState } from "react";
import {
  useDeleteEmployeeMutation,
  useGetAllEmployeeQuery,
} from "../../../feature/api/employeeApi";
import WarningDialogBox from "../../../components/WarningDialogBox";

/* ---------------- Table Headings ---------------- */
const tableHeadData = [
  "Employee",
  "Employee ID",
  "Full Name",
  "Gender",
  "Date Of Birth",
  "State",
  "Active",
  "Actions",
];

const BASE_URL = `${import.meta.env.VITE_API_BASE_URL}`; // move to env if needed

const EmployeeList = () => {
  const location = useLocation();
  const finalBread = formatBreadcrumb(location.pathname.split("/").pop());
  const { openSidebar } = useOutletContext();

  /* ---------------- Pagination ---------------- */
  const [currentPage, setCurrentPage] = useState(1);
  const limit = 10;

  /* ---------------- Filters ---------------- */
  const [search, setSearch] = useState("");
  const [gender, setGender] = useState("");
  const [isActive, setIsActive] = useState("");

  /* ---------------- Dialog & Snackbar ---------------- */
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  /* ---------------- API Calls ---------------- */
  const {
    data,
    isLoading,
    isFetching,
  } = useGetAllEmployeeQuery({
    page: currentPage,
    limit,
    search,
    gender,
    isActive: isActive === "" ? undefined : isActive === "true",
  });

  const [
    deleteEmployee,
    { data: deleteData, isLoading: deleteLoading, isError, isSuccess, error },
  ] = useDeleteEmployeeMutation();

  const employees = data?.data || [];
  const pagination = data?.pagination || {};

  const resetPage = () => setCurrentPage(1);

  const handlePageChange = (_, page) => {
    if (!isFetching) setCurrentPage(page);
  };

  const handleDeleteClick = (id) => {
    setSelectedId(id);
    setOpenDialog(true);
  };

  return (
    <TenderDetailsMainContainer>
      <Breadcrumps
        toHome="/employee/dashboard"
        bread="Employee"
        finalBread={finalBread}
      />

      {/* ---------------- Header ---------------- */}
      <SecondSection>
        <TendorDetailsText>Employee List</TendorDetailsText>
        <NavLink to="/employee/add-employee">
          <DepartmentalUsesButton text="Add Employee" color="#194E7E" />
        </NavLink>
      </SecondSection>

      {/* ---------------- Filters ---------------- */}
      <FilterSection>
        <SearchInput
          type="search"
          placeholder="Search by name"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            resetPage();
          }}
        />

        <Select
          value={gender}
          size="small"
          displayEmpty
          onChange={(e) => {
            setGender(e.target.value);
            resetPage();
          }}
        >
          <MenuItem value="">All Genders</MenuItem>
          <MenuItem value="male">Male</MenuItem>
          <MenuItem value="female">Female</MenuItem>
        </Select>

        <Select
          value={isActive}
          size="small"
          displayEmpty
          onChange={(e) => {
            setIsActive(e.target.value);
            resetPage();
          }}
        >
          <MenuItem value="">All Status</MenuItem>
          <MenuItem value="true">Active</MenuItem>
          <MenuItem value="false">Inactive</MenuItem>
        </Select>

        <DepartmentalUsesButton
          text="Print"
          color="#194E7E"
          onClick={() => window.print()}
        />
      </FilterSection>

      {/* ---------------- Table ---------------- */}
      <TableContainer
        component={Paper}
        sx={{ maxWidth: openSidebar ? "80vw" : "100vw" }}
      >
        <Table>
          <TableHeader>
            <TableRow>
              {tableHeadData.map((head, index) => (
                <TableHeadCell key={index}>{head}</TableHeadCell>
              ))}
            </TableRow>
          </TableHeader>

          <TableBody>
            {(isLoading || isFetching) && (
              <TableRow>
                <TableCell colSpan={tableHeadData.length} align="center">
                  <CircularProgress sx={{ color: "#194E7E" }} />
                </TableCell>
              </TableRow>
            )}

            {!isFetching &&
              employees.map((item) => {
                const imageUrl = item.profileImage
                  ? `${BASE_URL}/uploads/${item.profileImage}`
                  : "";

                return (
                  <TableRow key={item._id}>
                    {/* Avatar Column */}
                    <TableBodyCell>
                      <Avatar
                        src={imageUrl}
                        alt={item.fullName}
                        sx={{ width: 40, height: 40 }}
                      >
                        {item.fullName?.charAt(0)}
                      </Avatar>
                    </TableBodyCell>

                    <TableBodyCell>{item.employeeId}</TableBodyCell>
                    <TableBodyCell>{item.fullName}</TableBodyCell>
                    <TableBodyCell>{item.gender}</TableBodyCell>
                    <TableBodyCell>
                      {new Date(item.dob).toLocaleDateString()}
                    </TableBodyCell>
                    <TableBodyCell>{item.state}</TableBodyCell>
                    <TableBodyCell
                      sx={{ color: item.isActive ? "green" : "red" }}
                    >
                      {item.isActive ? "YES" : "NO"}
                    </TableBodyCell>

                    <TableBodyCell>
                      <ActionWrapper>
                        <NavLink to={`/employee/edit-employee/${item._id}`}>
                          <DepartmentalUsesButton text="Edit" color="#194E7E" />
                        </NavLink>
                        <DepartmentalUsesButton
                          text="Delete"
                          color="#D32F2F"
                          onClick={() => handleDeleteClick(item._id)}
                        />
                      </ActionWrapper>
                    </TableBodyCell>
                  </TableRow>
                );
              })}

            {!isFetching && employees.length === 0 && (
              <TableRow>
                <TableCell colSpan={tableHeadData.length} align="center">
                  No employees found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* ---------------- Pagination ---------------- */}
      <LastSection>
        <p>
          Showing page {pagination.currentPage || 1} of{" "}
          {pagination.totalPages || 1}
        </p>

        <Pagination
          count={pagination.totalPages || 1}
          page={pagination.currentPage || 1}
          onChange={handlePageChange}
          disabled={isFetching}
        />
      </LastSection>

      {/* ---------------- Delete Confirmation ---------------- */}
      <WarningDialogBox
        open={openDialog}
        setOpen={setOpenDialog}
        id={selectedId}
        performAction={deleteEmployee}
        isLoading={deleteLoading}
        isError={isError}
        isSuccess={isSuccess}
        error={error}
        data={deleteData}
        snackbar={snackbar}
        setSnackbar={setSnackbar}
        whereToNavigate="/employee/employee-details"
      />
    </TenderDetailsMainContainer>
  );
};

export default EmployeeList;

/* ---------------- Styled Components ---------------- */

const TenderDetailsMainContainer = styled("div")`
  width: 94%;
  height: 85vh;
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 20px;
`;

const SecondSection = styled("div")({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
});

const FilterSection = styled("div")({
  display: "flex",
  gap: "16px",
  alignItems: "center",
  flexWrap: "wrap",
});

const LastSection = styled("div")({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
});

const TendorDetailsText = styled("div")({
  fontSize: "24px",
  fontWeight: 700,
});

const TableHeader = styled(TableHead)({
  backgroundColor: "#E4EEF6",
});

const TableHeadCell = styled(TableCell)({
  fontSize: "14px",
  fontWeight: 500,
});

const TableBodyCell = styled(TableCell)({
  fontSize: "13px",
  whiteSpace: "nowrap",
});

const SearchInput = styled("input")({
  width: "260px",
  height: "36px",
  borderRadius: "10px",
  border: "1px solid #D0D9DF",
  padding: "0 12px",
});

const ActionWrapper = styled("div")({
  display: "flex",
  gap: "8px",
});
