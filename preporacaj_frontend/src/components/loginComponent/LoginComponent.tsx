import {
  Alert,
  Button,
  Card,
  CardContent,
  TextField,
  Typography,
} from "@mui/material";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import authService from "../../services/auth.service";
import { useAuth } from "../../context/AuthContext";
import { fetchCurrentProfile } from "../../services/profile.service";

function LoginComponent() {
  const { setProfile } = useAuth();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const navigate = useNavigate();

  const handleChange = (event: any) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  const handleLogin = async (event: any) => {
    event.preventDefault();

    const loginProfileDTO = {
      email: event.target.email?.value,
      password: event.target.password?.value,
    };

    try {
      await authService.login(loginProfileDTO);
      const userProfile = await fetchCurrentProfile();
      setProfile(userProfile);
      setError("");
      setSuccess("Успешно се најавивте!");
      setTimeout(function () {
        navigate("/my-recommendations");
      }, 100);
    } catch (error) {
      setSuccess("");
      setError("Неуспешна најава!");
    }
  };

  return (
    <div className="bg-light-purple flex flex-col gap-4 justify-center items-center min-h-screen">
      <Card className="w-80 sm:w-96">
        <CardContent>
          <Typography variant="h4" className="text-center !mb-4">
            <Link to="/home" className="text-primary hover:text-secondary">
              Препорачај
            </Link>
          </Typography>
          <form onSubmit={handleLogin} className="space-y-4">
            <TextField
              label="Емаил"
              placeholder="Емаил"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              fullWidth
              color="secondary"
              InputLabelProps={{
                shrink: true,
              }}
              sx={{
                "& input:-webkit-autofill": {
                  WebkitBoxShadow:
                    "0 0 0 100px var(--color-input-background) inset",
                  WebkitTextFillColor: "var(--color-text-primary)",
                  caretColor: "var(--color-text-primary)",
                  borderRadius: "inherit",
                },
              }}
            />
            <TextField
              label="Лозинка"
              placeholder="Лозинка"
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              fullWidth
              color="secondary"
              InputLabelProps={{
                shrink: true,
              }}
              sx={{
                "& input:-webkit-autofill": {
                  WebkitBoxShadow:
                    "0 0 0 100px var(--color-input-background) inset",
                  WebkitTextFillColor: "var(--color-text-primary)",
                  caretColor: "var(--color-text-primary)",
                  borderRadius: "inherit",
                },
              }}
            />
            <Button
              type="submit"
              variant="contained"
              color="secondary"
              fullWidth
            >
              Најави се
            </Button>
          </form>
          <Typography variant="body1" className="text-center !mt-2">
            Не сте регистрирани?{" "}
            <Link to="/signup" className="text-primary hover:text-secondary">
              Регистрирај се
            </Link>
          </Typography>
        </CardContent>
      </Card>
      {error && (
        <Alert severity="error" variant="filled">
          {error}
        </Alert>
      )}
      {success && (
        <Alert severity="success" variant="filled">
          {success}
        </Alert>
      )}
    </div>
  );
}

export default LoginComponent;
