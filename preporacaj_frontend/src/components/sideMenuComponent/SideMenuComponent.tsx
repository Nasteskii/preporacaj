import { useEffect, useState, MouseEvent } from "react";
import {
  Link,
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from "react-router-dom";
import {
  AppBar,
  IconButton,
  Toolbar,
  Menu as AppBarMenu,
  MenuItem as AppBarMenuItem,
} from "@mui/material";
import { Menu, MenuItem, Sidebar } from "react-pro-sidebar";
import { RiAccountCircleLine } from "react-icons/ri";
import { FiMenu, FiPlus, FiHeart, FiGrid } from "react-icons/fi";
import { categoryIcons } from "../../types/categoryIcons";
import "./SideMenuComponent.css";
import Home from "../../paths/home/home";
import MyRecommendations from "../../paths/my-recommendations/my-recommendations";
import ModalComponent from "../modalComponent/ModalComponent";
import AuthService from "../../services/auth.service";
import {
  fetchAllRecommendationCategories,
  fetchRecommendationCategoriesTree,
} from "../../services/recommendationCategories.service";
import { RecommendationCategory } from "../../types/RecommendationCategory";
import RecommendationCategoryComponent from "../recommendationCategoryComponent/RecommendationCategoryComponent";
import RecommendationComponent from "../recommendationComponent/RecommendationComponent";
import { FcBinoculars } from "react-icons/fc";
import ThemeToggleSwitch from "../themeToggler/ThemeToggleSwitch";
import CurrentProfile from "../../paths/profile/currentProfile";
import AllProfiles from "../../paths/profile/allProfiles";
import { fetchCurrentProfile } from "../../services/profile.service";
import { Profile } from "../../types/Profile";

function SideMenuComponent() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [profileLoading, setProfileLoading] = useState(true);

  const [menuCollapse, setMenuCollapse] = useState(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [showModal, setShowModal] = useState(false);
  const [modalText, setModalText] = useState("Дали сте сигурни?");
  const [modalInputs, setModalInputs] = useState<string[] | null>(null);
  const [formAction, setFormAction] = useState("");

  const [recommendationCategoriesTree, setRecommendationCategoriesTree] =
    useState<RecommendationCategory[]>([]);
  const [recommendationCategories, setRecommendationCategories] = useState<
    RecommendationCategory[]
  >([]);
  const [openCategoryId, setOpenCategoryId] = useState("");
  const location = useLocation();
  const path = location.pathname;
  const navigate = useNavigate();

  const handleWindowResize = () => {
    if (window.innerWidth <= 1080) {
      setMenuCollapse(true);
    }
  };

  const fetchData = async () => {
    try {
      const response = await fetchCurrentProfile();
      setProfile(response);
    } catch (error) {
      console.error("Error loading profile:", error);
    } finally {
      setProfileLoading(false);
    }

    try {
      const [treeResponse, categoriesResponse] = await Promise.all([
        fetchRecommendationCategoriesTree(),
        fetchAllRecommendationCategories(),
      ]);

      setRecommendationCategoriesTree(treeResponse?.data ?? []);
      setRecommendationCategories(categoriesResponse?.data ?? []);
    } catch (error) {
      console.error("Error fetching recommendation categories:", error);
    }
  };

  useEffect(() => {
    fetchData();

    if (path === "/") {
      window.location.href = "/home";
    }

    handleWindowResize();
    window.addEventListener("resize", handleWindowResize);

    return () => {
      window.removeEventListener("resize", handleWindowResize);
    };
  }, []);

  const menuIconClick = () => {
    setMenuCollapse((prevCollapse) => !prevCollapse);
  };

  const toggleCategory = (id: string) => {
    setOpenCategoryId((prev: string) => (prev === id ? "" : id));
  };

  const openProfileMenu = (event: MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const closeProfileMenu = () => {
    setAnchorEl(null);
  };

  const logOut = () => {
    AuthService.logout();
  };

  const openLogoutModal = () => {
    setShowModal(true);
    setModalText("Дали сте сигурни?");
    setFormAction("");
    setModalInputs(null);
  };

  const openAddRecommendationCategoryModal = (
    modalText: string,
    formAction: string,
  ) => {
    setShowModal(true);
    setModalText(modalText);
    setFormAction(formAction);
    setModalInputs([]);
  };

  const closeModal = () => {
    setShowModal(false);
    fetchData();
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      <AppBar className="!bg-appbar !text-text-primary !shadow-lg !static shrink-0">
        <Toolbar className="!min-h-16">
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            className="hover:text-dark-purple focus:outline-none"
            onClick={menuIconClick}
          >
            <FiMenu />
          </IconButton>
          <Link
            to="/home"
            className="text-primary hover:text-secondary text-2xl sm:text-3xl font-light flex flex-nowrap items-center md:ml-4"
          >
            <FcBinoculars className="w-12 h-12 border-r border-r-gray-light m-2 pr-2" />
            Препораки
          </Link>

          {profile ? (
            <div className="flex ml-auto">
              <div className="m-auto hidden sm:block">
                <p className="text-center text-md">
                  {profile?.name} {profile?.surname}
                </p>
                {profile?.role === "ROLE_SUPERUSER" && (
                  <p className="text-center text-sm">АДМИНИСТРАТОР</p>
                )}
              </div>
              <IconButton
                size="large"
                aria-label="account of current user"
                aria-controls="menu-appbar"
                aria-haspopup="true"
                onClick={openProfileMenu}
                color="inherit"
              >
                <RiAccountCircleLine />
              </IconButton>
              <AppBarMenu
                id="menu-appbar"
                anchorEl={anchorEl}
                anchorOrigin={{
                  vertical: "bottom",
                  horizontal: "right",
                }}
                keepMounted
                transformOrigin={{
                  vertical: "top",
                  horizontal: "right",
                }}
                open={Boolean(anchorEl)}
                onClose={closeProfileMenu}
              >
                <AppBarMenuItem
                  onClick={() => {
                    navigate("/profile");
                    closeProfileMenu();
                  }}
                >
                  Профил
                </AppBarMenuItem>

                {profile?.role === "ROLE_SUPERUSER" && (
                  <AppBarMenuItem
                    onClick={() => {
                      navigate("/profiles");
                      closeProfileMenu();
                    }}
                  >
                    Корисници
                  </AppBarMenuItem>
                )}

                <AppBarMenuItem
                  onClick={() => {
                    openLogoutModal();
                    closeProfileMenu();
                  }}
                >
                  Одјави се
                </AppBarMenuItem>
              </AppBarMenu>
            </div>
          ) : (
            <Link
              to="/login"
              className="text-text-primary hover:text-text-secondary text-lg ml-auto"
            >
              Најави се
            </Link>
          )}
          <div className="ml-4">
            <ThemeToggleSwitch />
          </div>
        </Toolbar>
      </AppBar>
      <div className="flex flex-1 min-h-0 overflow-hidden">
        <div
          className={`shrink-0 h-full overflow-hidden transition-all duration-300
        ${menuCollapse ? "w-0" : "w-[248px]"}`}
        >
          <Sidebar
            className="sidebar h-full !border-r-0 !overflow-y-auto"
            collapsed={menuCollapse}
          >
            <Menu>
              {profile && (
                <MenuItem
                  icon={<FiHeart />}
                  component={<Link to="/my-recommendations" />}
                  className={
                    path.includes("my-recommendations")
                      ? "bg-medium-purple border-l-4 border-deep-purple mb-6"
                      : "mb-6"
                  }
                >
                  Мои препораки
                </MenuItem>
              )}
              <h3 className="text-lg text-primary px-5">Категории</h3>
              {recommendationCategoriesTree.length > 0 &&
                recommendationCategoriesTree.map(
                  (recommendationCategory, index) => {
                    const isOpen = openCategoryId === recommendationCategory.id;
                    let Icon =
                      categoryIcons[recommendationCategory.icon] || FiGrid;
                    return (
                      <div key={index}>
                        <MenuItem
                          icon={<Icon />}
                          onClick={() => {
                            navigate(`${recommendationCategory.id}`);
                            toggleCategory(recommendationCategory.id);
                          }}
                          className={`flex justify-between items-center ${
                            path.includes(recommendationCategory.id)
                              ? "bg-medium-purple text-purple border-l-4 border-deep-purple"
                              : ""
                          }`}
                        >
                          <span className="whitespace-normal break-words flex-1 min-w-0">
                            {recommendationCategory.name}
                          </span>
                          {recommendationCategory.subCategories.length > 0 && (
                            <span
                              className="ml-2"
                              style={{
                                display: "inline-block",
                                transform: isOpen
                                  ? "rotate(180deg)"
                                  : "rotate(0deg)",
                                transition: "transform 200ms ease",
                              }}
                            >
                              ▼
                            </span>
                          )}
                        </MenuItem>
                        {isOpen && (
                          <div className="ml-4 flex flex-col">
                            {recommendationCategory.subCategories?.map(
                              (sub, i) => {
                                Icon = categoryIcons[sub.icon] || FiGrid;
                                return (
                                  <MenuItem
                                    key={i}
                                    icon={<Icon />}
                                    onClick={() => navigate(`${sub.id}`)}
                                    className={`flex justify-between items-center text-sm ${
                                      path.includes(sub.id)
                                        ? "bg-medium-purple text-purple border-l-4 border-deep-purple"
                                        : ""
                                    }`}
                                  >
                                    {sub.name}
                                  </MenuItem>
                                );
                              },
                            )}

                            {profile && profile.role === "ROLE_SUPERUSER" && (
                              <div
                                onClick={() =>
                                  openAddRecommendationCategoryModal(
                                    "Додади подкатегорија",
                                    "addRecommendationSubCategory",
                                  )
                                }
                                className="flex items-center justify-start text-sm cursor-pointer px-3 py-2 hover:bg-gray-100"
                              >
                                <FiPlus className="!w-6 !h-6 !mx-2" />
                                <span>Додади подкатегорија</span>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  },
                )}
              {profile && profile.role === "ROLE_SUPERUSER" && (
                <MenuItem
                  icon={<FiPlus />}
                  onClick={() =>
                    openAddRecommendationCategoryModal(
                      "Додади категорија",
                      "addRecommendationCategory",
                    )
                  }
                  className="mt-auto"
                >
                  Додади категорија
                </MenuItem>
              )}
            </Menu>
          </Sidebar>
          {showModal && (
            <ModalComponent
              modalText={modalText}
              modalInputs={modalInputs}
              action={formAction}
              cancel={closeModal}
              confirm={logOut}
              recommendationCategoryId={openCategoryId}
            />
          )}
        </div>

        <Routes>
          <Route index path="/home" element={<Home />} />
          <Route path="/profile" element={<CurrentProfile />} />
          <Route
            path="/profiles"
            element={
              profileLoading ? (
                <div>Се вчитува...</div>
              ) : profile?.role === "ROLE_SUPERUSER" ? (
                <AllProfiles />
              ) : (
                <Navigate to="/home" replace />
              )
            }
          />
          <Route path="/my-recommendations/*" element={<MyRecommendations />} />
          <Route
            path={`/my-recommendations/:recommendationId`}
            element={<RecommendationComponent />}
          />
          <Route
            path="/:recommendationCategoryId/*"
            element={
              <RecommendationCategoryComponent
                recommendationCategories={recommendationCategories}
                fetchSideMenuData={fetchData}
              />
            }
          />
          <Route
            path={`/:recommendationCategoryId/:recommendationId`}
            element={<RecommendationComponent />}
          />
        </Routes>
      </div>
    </div>
  );
}

export default SideMenuComponent;
