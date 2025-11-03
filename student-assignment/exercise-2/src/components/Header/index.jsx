import { useNavigate } from "react-router-dom";
import "./index.css";
import {
  Grid,
  Typography,
  Box,
  Badge,
  Link,
  Button,
  IconButton,
} from "@mui/material";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import { useSelector } from "react-redux";
import { useState } from "react";

export default function Header({ totalPrice, totalQuantity }) {
  const navigate = useNavigate();
  const [active, setactive] = useState("");

  return (
    <section className="hero" style={{ marginBottom: 50 }}>
      <header className="header" style={{ height: "100px" }}>
        <Box sx={{ height: "100%", alignItems: "center" }} component="section">
          <Grid
            container
            spacing={2}
            sx={{
              boxSizing: "border-box",
              flexFlow: "wrap",
              display: "flex",
              justifyContent: "space-around",
              alignItems: "center",
              width: "100%",
              marginTop: "-16px",
              marginLeft: "-16px",
            }}
          >
            {/* Left side: logo */}
            <Grid className="logo">
              <Box display="flex" alignItems="center" gap={2}>
                <img
                  src="https://www.apsignals.com/Logo/light-mode.png"
                  alt="logo"
                  style={{ width: "70px" }}
                />
                <Typography variant="h6">Simply Natural</Typography>
              </Box>
            </Grid>

            {/* Right side: nav + basket */}
            <Grid
              className="shopping-basket"
              sx={{ display: "flex", gap: "50px", alignItems: "center" }}
            >
              <Box display="flex" alignItems="center" gap={1}>
                <nav>
                  <ul
                    style={{
                      display: "flex",
                      gap: "25px",
                      listStyle: "none",
                      fontFamily: " oppins, sans-serif",
                    }}
                    className="nav-bar"
                  >
                    <li>
                      <Link
                        underline="none"
                        onClick={() => (navigate("/"), setactive("home"))}
                        style={{
                          color: active === "home" ? "#fc5f5f" : "black",
                        }}
                        className="link"
                      >
                        Home
                      </Link>
                    </li>
                    <li>
                      <Link underline="none" className="link">
                        About Us
                      </Link>
                    </li>
                    <li>
                      <Link underline="none" className="link">
                        Contact Us
                      </Link>
                    </li>
                  </ul>
                </nav>
              </Box>
              <Box display="flex" gap={1}>
                <span>{`$${totalPrice}.00`}</span>
                <Badge badgeContent={totalQuantity} color="error">
                  <ShoppingCartOutlinedIcon
                    onClick={() =>( navigate("/basket"), setactive("basket"))}
                    style={{
                      color: active === "basket" ? "#fc5f5f" : "black",
                    }}
                  />
                </Badge>
              </Box>
            </Grid>
          </Grid>
        </Box>
      </header>
      <Grid
        container
        spacing={2}
        sx={{
          boxSizing: "border-box",
          flexFlow: "wrap",
          display: "flex",
          width: "70%",
          margin: "3rem auto 0px",
        }}
      >
        {/* Left content */}
        <Grid>
          <Typography variant="h6">Best Quality Plants</Typography>
          <Typography
            variant="h2"
            sx={{
              fontFamily: "Roboto, Helvetica, Arial, sans-serif",
              letterSpacing: "0.00833em",
              margin: "1rem 0px 1rem -10px",
              fontWeight: 400,
              lineHeight: "80px",
              fontSize: "60px",
            }}
          >
            Amazing Variety <br /> Of Plants Starting <br /> Just $12
          </Typography>
          <Button
            variant="contained"
            className="shop-btn"
            sx={{
              borderRadius: "80px",
              padding: "0.7rem 2rem",
            }}
          >
            SHOP NOW
          </Button>
        </Grid>

        {/* Right content */}
        <Grid>{/* maybe an image or empty for spacing */}</Grid>
      </Grid>
    </section>
  );
}
