import TextField from "@mui/material/TextField";
import { useLocation, useNavigate } from "react-router-dom";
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

function ListItemComponent({
  recommendationCategoryId,
  recommendations,
  fetchData,
  page,
  rowsPerPage,
  totalElements,
  setPage,
  setRowsPerPage,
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

  const navigate = useNavigate();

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

      const firstNumber = first === "Нема рејтинг" ? 0 : Number(first);
      const secondNumber = second === "Нема рејтинг" ? 0 : Number(second);

      if (Number.isFinite(firstNumber) && Number.isFinite(secondNumber)) {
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
    setModalInputs(["", ""]);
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
            onClick={openAddModal}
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
          className="bg-surface"
          sx={{
            width: 384,
            marginLeft: "auto",
          }}
        />
      </Box>

      {filteredData.length > 0 && (
        <div>
          <TableContainer
            component={Paper}
            sx={{
              height: "100%",
              overflowX: "visible",
              overflowY: "auto",

              scrollbarWidth: "thin",
              scrollbarColor: "var(--scrollbar-thumb) var(--scrollbar-track)",

              "&::-webkit-scrollbar": {
                height: "8px",
              },
              "&::-webkit-scrollbar-track": {
                backgroundColor: "var(--scrollbar-track)",
              },
              "&::-webkit-scrollbar-thumb": {
                backgroundColor: "var(--scrollbar-thumb)",
                borderRadius: "8px",
              },
              "&::-webkit-scrollbar-thumb:hover": {
                backgroundColor: "var(--scrollbar-thumb-hover)",
              },
            }}
          >
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell
                    sx={{
                      minWidth: 150,
                      whiteSpace: "nowrap",
                    }}
                  >
                    <TableSortLabel
                      active={sortField === "title"}
                      direction={sortField === "title" ? sortDirection : "asc"}
                      onClick={() => handleSort("title")}
                    >
                      Име
                    </TableSortLabel>
                  </TableCell>

                  <TableCell>
                    <TableSortLabel
                      active={sortField === "availabilityRating"}
                      direction={
                        sortField === "availabilityRating"
                          ? sortDirection
                          : "asc"
                      }
                      onClick={() => handleSort("availabilityRating")}
                    >
                      Рејтинг за достапност
                    </TableSortLabel>
                  </TableCell>

                  <TableCell>
                    <TableSortLabel
                      active={sortField === "reliabilityRating"}
                      direction={
                        sortField === "reliabilityRating"
                          ? sortDirection
                          : "asc"
                      }
                      onClick={() => handleSort("reliabilityRating")}
                    >
                      Рејтинг за надежност
                    </TableSortLabel>
                  </TableCell>

                  <TableCell>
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

                  <TableCell>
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

                  <TableCell>
                    <TableSortLabel
                      active={sortField === "fullName"}
                      direction={
                        sortField === "fullName" ? sortDirection : "asc"
                      }
                      onClick={() => handleSort("fullName")}
                    >
                      Автор
                    </TableSortLabel>
                  </TableCell>

                  {profile?.role === "ROLE_SUPERUSER" && (
                    <TableCell>
                      <TableSortLabel
                        active={sortField === "status"}
                        direction={
                          sortField === "status" ? sortDirection : "asc"
                        }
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
                      backgroundColor: "mode",
                    }}
                  />
                </TableRow>
              </TableHead>

              <TableBody>
                {sortedData.map((row: any) => (
                  <TableRow
                    key={row.id}
                    hover
                    sx={{
                      cursor: "pointer",
                      "&:hover td": {
                        color: "primary.main",
                      },
                    }}
                    onClick={() => navigate(row.id)}
                  >
                    <TableCell>{row.title}</TableCell>
                    <TableCell>{row.availabilityRating}</TableCell>
                    <TableCell>{row.reliabilityRating}</TableCell>
                    <TableCell>{row.priceRating}</TableCell>
                    <TableCell>{row.overallRating}</TableCell>
                    <TableCell>{row.fullName}</TableCell>

                    {profile?.role === "ROLE_SUPERUSER" && (
                      <TableCell>{row.status}</TableCell>
                    )}

                    <TableCell
                      align="right"
                      sx={{
                        right: 0,
                      }}
                    >
                      {(profile?.email === row.email ||
                        profile?.role === "ROLE_SUPERUSER") && (
                        <IconButton
                          aria-label="delete"
                          onClick={(event) => {
                            event.stopPropagation();
                            openDeleteModal(row.id);
                          }}
                          size="small"
                          color="error"
                        >
                          <FiTrash2 />
                        </IconButton>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          <TablePagination
            component="div"
            count={totalElements}
            page={page}
            onPageChange={(_, newPage) => setPage(newPage)}
            rowsPerPage={rowsPerPage}
            onRowsPerPageChange={(event) => {
              setRowsPerPage(parseInt(event.target.value, 10));
              setPage(0);
            }}
            rowsPerPageOptions={[5, 10, 25, 50]}
            className="scrollable-container"
          />
        </div>
      )}

      {filteredData.length === 0 && (
        <Typography variant="h6" className="text-center">
          Нема препораки
        </Typography>
      )}
    </div>
  );
}

export default ListItemComponent;
