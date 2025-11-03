import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Add_PLANT, INCREASE_PLANT } from "../../store/slice/productSlice";
import {
  Container,
  Box,
  CardActionArea,
  Typography,
  CardMedia,
  CardContent,
  Card,
  ButtonBase,
  Tooltip,
  Fade,
  Slide,
} from "@mui/material";
import Rating from "../showRating";
import ShowSnackbar from "../Snackbar";
import ShoppingBasketIcon from "@mui/icons-material/ShoppingBasket";
import "./index.css";

function SlideTransition(props) {
  return <Slide {...props} direction="right" />;
}

export default function HomePage({ data }) {
  const product = useSelector((state) => state.product);
  console.log(product)

  const dispatch = useDispatch();

  const [state, setState] = useState({
    open: false,
    Transition: Fade,
    key: new Date().getTime(),
  });
  const handleClick = (Transition) => {
    setState({
      open: true,
      Transition,
    });
  };
  const handleClose = () => {
    setState({
      ...state,
      open: false,
    });
  };

  const handleAddOrIncrease = (plant) => {
    const foundPlant = product.find((p) => p.id === plant.id);

    dispatch(foundPlant ? INCREASE_PLANT({ id: plant.id }) : Add_PLANT(plant));

    handleClick(SlideTransition);
  };

  return (
    <main style={{ height: 1000 }}>
      <Container maxWidth="lg" fixed>
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 4,
            justifyContent: "center", // optional: center them horizontally
          }}
        >
          {data.map((d) => (
            <Card
              key={d.id}
              sx={{
                backgroundColor: "rgb(255, 255, 255)",
                color: "rgba(0, 0, 0, 0.87)",
                width: 236,
                height: 400,
                boxShadow: "none",
                position: "relative",
                transition: "box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1)",
                borderRadius: 4,
                overflow: "hidden",
                "&:hover .add-to-card": { opacity: 1, visibility: "visible" },
              }}
            >
              <ButtonBase
                disableRipple
                disableTouchRipple
                variant="text"
                color="primary"
                size="medium"
                className="card-tooltip add-to-card"
                sx={{
                  textTransform: "none",
                  fontWeight: 600,
                  "&:hover": {
                    backgroundColor: "transparent",
                  },
                  position: "absolute",
                  right: 5,
                  top: 5,
                  transition:
                    "background-color 250ms cubic-bezier(0.4, 0, 0.2, 1), box-shadow 250ms cubic-bezier(0.4, 0, 0.2, 1), border-color 250ms cubic-bezier(0.4, 0, 0.2, 1), color 250ms cubic-bezier(0.4, 0, 0.2, 1)",
                  visibility: "hidden",
                }}
                onClick={() => handleAddOrIncrease(d)}
              >
                <Tooltip title="add to cart">
                  <ShoppingBasketIcon />
                </Tooltip>
              </ButtonBase>

              <CardMedia
                component="img"
                height="140"
                image={d.src}
                alt="green iguana"
                sx={{
                  display: "block",
                  backgroundSize: "cover",
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "center center",
                  height: 236,
                }}
              />
              <CardContent>
                <Typography
                  variant="body1"
                  component="span"
                  sx={{
                    fontFamily: "Roboto, Helvetica, Arial, sans-serif",
                    color: "rgb(93, 97, 103)",
                    fontWeight: 400,
                    fontSize: "0.75rem",
                  }}
                >
                  {d.type}
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    margin: "0px 0px 0.35em",
                    fontFamily: "Roboto, Helvetica, Arial, sans-serif",
                    fontWeight: 500,
                    fontSize: "15px",
                  }}
                >
                  {d.name}
                </Typography>
                <Rating rating={d.stars} />
                <Box sx={{ display: "flex", gap: 1 }}>
                  <Typography
                    variant="body1"
                    component="p"
                    sx={{
                      margin: "0px 0px 0.35em",
                      fontFamily: "Roboto, Helvetica, Arial, sans-serif",
                      fontWeight: 600,
                      fontSize: "13px",
                      color: d.offPrice ? "gray" : "rgb(93, 97, 103)",
                      textDecoration: d.offPrice ? "line-through" : "none",
                    }}
                  >
                    {`$${d.price}`}
                  </Typography>
                  {d.offPrice && (
                    <Typography
                      variant="body1"
                      component="p"
                      sx={{
                        margin: "0px 0px 0.35em",
                        fontFamily: "Roboto, Helvetica, Arial, sans-serif",
                        fontWeight: 600,
                        fontSize: "13px",
                        color: "rgb(93, 97, 103)",
                      }}
                    >
                      {`$${d.offPrice}`}
                    </Typography>
                  )}
                </Box>
              </CardContent>
            </Card>
          ))}
          <ShowSnackbar
            handleClick={handleClick}
            handleClose={handleClose}
            state={state}
          />
        </Box>
      </Container>
    </main>
  );
}
