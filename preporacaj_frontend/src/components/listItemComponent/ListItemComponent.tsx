import TextField from "@mui/material/TextField";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { Link, useLocation } from "react-router-dom";
import { FiPlus, FiTrash2 } from "react-icons/fi";
import {
  Box,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TableSortLabel,
  Typography,
} from "@mui/material";
import ModalComponent from "../modalComponent/ModalComponent";
import { useMemo, useState } from "react";
import { RecommendationsList } from "../../types/RecommendationsList";
import { useAuth } from "../../context/AuthContext";

const theme = createTheme({
  components: {
    MuiInputLabel: {
      styleOverrides: {
        root: {
          "&.Mui-focused": {
            color: "#800080",
          },
        },
      },
    },

    MuiTextField: {
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root": {
            "&.Mui-focused fieldset": {
              borderColor: "#800080",
            },
          },
        },
      },
    },

    MuiTableContainer: {
      styleOverrides: {
        root: {
          backgroundColor: "#F3E5F5",
        },
      },
    },

    MuiTable: {
      styleOverrides: {
        root: {
          backgroundColor: "#F3E5F5",
        },
      },
    },

    MuiTableHead: {
      styleOverrides: {
        root: {
          backgroundColor: "#E1BEE7",
        },
      },
    },

    MuiTableCell: {
      styleOverrides: {
        root: {
          borderColor: "#CE93D8",
        },

        head: {
          backgroundColor: "#E1BEE7",
          color: "#4A148C",
          fontWeight: 600,
        },

        body: {
          backgroundColor: "#F3E5F5",
          color: "#000",
        },
      },
    },

    MuiTableRow: {
      styleOverrides: {
        root: {
          "&:hover": {
            backgroundColor: "#E1BEE7",
          },
        },
      },
    },

    MuiTableSortLabel: {
      styleOverrides: {
        root: {
          color: "#4A148C",

          "&:hover": {
            color: "#800080",
          },

          "&.Mui-active": {
            color: "#4A148C",
          },
        },

        icon: {
          color: "#4A148C !important",
        },
      },
    },
  },
});

function ListItemComponent({
  recommendationCategoryId,
  recommendations,
  fetchData,
}: RecommendationsList) {
  const location = useLocation();
  const path = location.pathname;
  const { profile } = useAuth();
  const [showModal, setShowModal] = useState(false);
  const [modalText, setModalText] = useState("Дали сте сигурни?");
  const [modalInputs, setModalInputs] = useState<string[] | null>(null);
  const [formAction, setFormAction] = useState("");
  const [recommendationId, setRecommendationId] = useState<
    string | undefined
  >();
  const [searchText, setSearchText] = useState("");
  const [sortField, setSortField] = useState<string>("overallRating");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const filteredData = useMemo(() => {
    if (!recommendations) {
      return [];
    }

    const search = searchText.toLowerCase().trim();

    return recommendations
      .filter(
        (item) =>
          item.status === "ACTIVE" || profile?.role === "ROLE_SUPERUSER",
      )
      .filter((item) => {
        if (!search) {
          return true;
        }

        return (
          item.title?.toLowerCase().includes(search) ||
          item.recommendationContent?.toLowerCase().includes(search) ||
          item.profile.email?.toLowerCase().includes(search) ||
          item.profile.name?.toLowerCase().includes(search) ||
          item.profile.surname?.toLowerCase().includes(search)
        );
      })
      .map((item) => ({
        id: item.id,
        email: item.profile.email,
        fullName: `${item.profile.name} ${item.profile.surname}`,
        title: item.title,

        availabilityRating:
          item.availabilityRating === 0
            ? "Нема рејтинг"
            : item.availabilityRating.toFixed(2),

        reliabilityRating:
          item.reliabilityRating === 0
            ? "Нема рејтинг"
            : item.reliabilityRating.toFixed(2),

        priceRating:
          item.priceRating === 0 ? "Нема рејтинг" : item.priceRating.toFixed(2),

        overallRating:
          item.overallRating === 0
            ? "Нема рејтинг"
            : item.overallRating.toFixed(2),

        status: item.status === "ACTIVE" ? "АКТИВНА" : "НЕАКТИВНА",
      }));
  }, [recommendations, profile, searchText]);

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchText(event.target.value);
    setPage(0);
  };

  const sortedData = useMemo(() => {
    return [...filteredData].sort((a: any, b: any) => {
      const first = a[sortField];
      const second = b[sortField];

      const firstNumber = Number(first);
      const secondNumber = Number(second);

      if (!isNaN(firstNumber) && !isNaN(secondNumber)) {
        return sortDirection === "asc"
          ? firstNumber - secondNumber
          : secondNumber - firstNumber;
      }

      return sortDirection === "asc"
        ? String(first).localeCompare(String(second))
        : String(second).localeCompare(String(first));
    });
  }, [filteredData, sortField, sortDirection]);

  const handleSort = (field: string) => {
    if (sortField === field) {
      setSortDirection((current) => (current === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const openAddModal = () => {
    setShowModal(true);
    setModalText("Додади препорака");
    setFormAction("addRecommendation");
    const inputs = ["", ""];
    setModalInputs(inputs);
  };

  const openDeleteModal = (recommendationId: string) => {
    setShowModal(true);
    setModalText("Избриши препорака?");
    setFormAction("deleteRecommendation");
    setModalInputs(null);
    setRecommendationId(recommendationId);
  };

  const closeModal = () => {
    setShowModal(false);
    fetchData();
  };

  return (
    <div className="w-4/5 m-auto">
      {showModal && (
        <ModalComponent
          modalText={modalText}
          modalInputs={modalInputs}
          action={formAction}
          cancel={closeModal}
          recommendationCategoryId={recommendationCategoryId}
          recommendationId={recommendationId}
        />
      )}
      <ThemeProvider theme={theme}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 2,
          }}
        >
          {path.substring(1) !== "my-recommendations" && profile && (
            <IconButton
              aria-label="add"
              onClick={() => openAddModal()}
              size="large"
              color="secondary"
            >
              <FiPlus />
            </IconButton>
          )}

          <TextField
            label="Search"
            variant="outlined"
            size="small"
            value={searchText}
            onChange={handleSearch}
            sx={{
              width: 384,
              marginLeft: "auto",
            }}
          />
        </Box>

        <TableContainer
          component={Paper}
          sx={{
            maxHeight: "calc(100vh - 220px)",
            overflow: "auto",
            backgroundColor: "#F3E5F5",
          }}
        >
          <Table stickyHeader>
            <TableHead>
              <TableRow>
                <TableCell sx={{ minWidth: 200, cursor: "pointer" }}>
                  <TableSortLabel
                    active={sortField === "title"}
                    direction={sortField === "title" ? sortDirection : "asc"}
                    onClick={() => handleSort("title")}
                  >
                    Име
                  </TableSortLabel>
                </TableCell>

                <TableCell sx={{ minWidth: 120, cursor: "pointer" }}>
                  <TableSortLabel
                    active={sortField === "availabilityRating"}
                    direction={
                      sortField === "availabilityRating" ? sortDirection : "asc"
                    }
                    onClick={() => handleSort("availabilityRating")}
                  >
                    Рејтинг за достапност
                  </TableSortLabel>
                </TableCell>

                <TableCell sx={{ minWidth: 120, cursor: "pointer" }}>
                  <TableSortLabel
                    active={sortField === "reliabilityRating"}
                    direction={
                      sortField === "reliabilityRating" ? sortDirection : "asc"
                    }
                    onClick={() => handleSort("reliabilityRating")}
                  >
                    Рејтинг за надежност
                  </TableSortLabel>
                </TableCell>

                <TableCell sx={{ minWidth: 120, cursor: "pointer" }}>
                  <TableSortLabel
                    active={sortField === "priceRating"}
                    direction={
                      sortField === "priceRating" ? sortDirection : "asc"
                    }
                    onClick={() => handleSort("priceRating")}
                  >
                    Рејтинг за цена
                  </TableSortLabel>
                </TableCell>

                <TableCell sx={{ minWidth: 120, cursor: "pointer" }}>
                  <TableSortLabel
                    active={sortField === "overallRating"}
                    direction={
                      sortField === "overallRating" ? sortDirection : "asc"
                    }
                    onClick={() => handleSort("overallRating")}
                  >
                    Вкупен рејтинг
                  </TableSortLabel>
                </TableCell>

                <TableCell sx={{ minWidth: 180, cursor: "pointer" }}>
                  <TableSortLabel
                    active={sortField === "fullName"}
                    direction={sortField === "fullName" ? sortDirection : "asc"}
                    onClick={() => handleSort("fullName")}
                  >
                    Автор
                  </TableSortLabel>
                </TableCell>

                {profile?.role === "ROLE_SUPERUSER" && (
                  <TableCell sx={{ minWidth: 100, cursor: "pointer" }}>
                    <TableSortLabel
                      active={sortField === "status"}
                      direction={sortField === "status" ? sortDirection : "asc"}
                      onClick={() => handleSort("status")}
                    >
                      Статус
                    </TableSortLabel>
                  </TableCell>
                )}

                <TableCell
                  align="right"
                  sx={{
                    minWidth: 120,
                    position: "sticky",
                    right: 0,
                    zIndex: 3,
                  }}
                ></TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {sortedData
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((row: any) => (
                  <TableRow
                    key={row.id}
                    hover
                    sx={{
                      "&:last-child td": {
                        borderBottom: 0,
                      },
                    }}
                  >
                    <TableCell>
                      <Link
                        to={row.id}
                        className="text-black hover:text-purple no-underline"
                      >
                        {row.title}
                      </Link>
                    </TableCell>

                    <TableCell>
                      <Link
                        to={row.id}
                        className="text-black hover:text-purple no-underline"
                      >
                        {row.availabilityRating}
                      </Link>
                    </TableCell>

                    <TableCell>
                      <Link
                        to={row.id}
                        className="text-black hover:text-purple no-underline"
                      >
                        {row.reliabilityRating}
                      </Link>
                    </TableCell>

                    <TableCell>
                      <Link
                        to={row.id}
                        className="text-black hover:text-purple no-underline"
                      >
                        {row.priceRating}
                      </Link>
                    </TableCell>

                    <TableCell>
                      <Link
                        to={row.id}
                        className="text-black hover:text-purple no-underline"
                      >
                        {row.overallRating}
                      </Link>
                    </TableCell>

                    <TableCell>
                      <Link
                        to={row.id}
                        className="text-black hover:text-purple no-underline"
                      >
                        {row.fullName}
                      </Link>
                    </TableCell>

                    {profile?.role === "ROLE_SUPERUSER" && (
                      <TableCell>
                        <Link
                          to={row.id}
                          className="text-black hover:text-purple no-underline"
                        >
                          {row.status}
                        </Link>
                      </TableCell>
                    )}

                    <TableCell
                      align="right"
                      sx={{
                        position: "sticky",
                        right: 0,
                      }}
                    >
                      {(profile?.email === row.email ||
                        profile?.role === "ROLE_SUPERUSER") && (
                        <IconButton
                          aria-label="delete"
                          onClick={() => openDeleteModal(row.id)}
                          size="small"
                          color="error"
                        >
                          <FiTrash2 />
                        </IconButton>
                      )}
                    </TableCell>
                  </TableRow>
                ))}

              {sortedData.length === 0 && (
                <TableRow>
                  <TableCell
                    colSpan={profile?.role === "ROLE_SUPERUSER" ? 8 : 7}
                    align="center"
                    sx={{ py: 5 }}
                  >
                    <Typography variant="h6">Нема препораки</Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
        <TablePagination
          component="div"
          count={sortedData.length}
          page={page}
          onPageChange={(_, newPage) => setPage(newPage)}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={(event) => {
            setRowsPerPage(parseInt(event.target.value, 10));
            setPage(0);
          }}
          rowsPerPageOptions={[5, 10, 25, 50]}
        />
      </ThemeProvider>
    </div>
  );
}

export default ListItemComponent;
