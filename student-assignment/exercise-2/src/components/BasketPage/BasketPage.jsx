import {
  Box,
  Container,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  IconButton,
} from "@mui/material";
import { useSelector } from "react-redux";
import ClearRoundedIcon from "@mui/icons-material/ClearRounded";
import { useDispatch } from "react-redux";
import { REMOVE_PLANT } from "../../store/slice/productSlice";

export default function BasketPage({ totalPrice }) {
  const dispatch = useDispatch();
  const basket = useSelector((sata) => sata.product);
  return (
    <Container maxWidth="lg" fixed>
      <Box sx={{ marginBottom: "3rem" }}>
        <Paper elevation={3}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Plant List</TableCell>
                <TableCell sx={{ textAlign: "center" }}>Quantity</TableCell>
                <TableCell sx={{ textAlign: "center" }}>Price $</TableCell>
                <TableCell sx={{ textAlign: "center" }}>Stars</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {basket.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>{item.name}</TableCell>
                  <TableCell sx={{ textAlign: "center" }}>
                    {item.quantity}
                  </TableCell>
                  <TableCell sx={{ textAlign: "center" }}>
                    {item.offPrice ? item.offPrice : item.price}
                  </TableCell>
                  <TableCell sx={{ textAlign: "center" }}>
                    {item.stars}
                  </TableCell>
                </TableRow>
              ))}
              <TableRow>
                <TableCell sx={{fontSize: 18}}>Total</TableCell>
                <TableCell></TableCell>
                <TableCell
                  sx={{ textAlign: "center", fontSize: 18 }}
                >{`${totalPrice}.00`}</TableCell>
                <TableCell></TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </Paper>
      </Box>
      <Box>
        <Grid container spacing={2}>
          {basket.map((item) => (
            <Grid size={12} key={item.id}>
              <Card elevation={3} sx={{ display: "flex", width: "100%" }}>
                <CardMedia
                  component="img"
                  image={item.src}
                  alt={item.name}
                  sx={{
                    display: "block",
                    width: 151,
                    backgroundSize: "cover",
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "center center",
                    objectFit: "cover",
                  }}
                />
                <Box sx={{width : "60%"}}>
                  <CardContent>
                    <Typography variant="h5" sx={{fontSize: "20px", marginBottom: "12px"}}>{item.name}</Typography>
                    <Typography variant="subtitle1" color="rgba(0, 0, 0, 0.6)">
                      {`${item.quantity} x ${item.offPrice ? item.offPrice : item.price}`}
                    </Typography>
                  </CardContent>
                </Box>
                <CardContent
                  sx={{
                    display: "flex",
                    justifyContent: "flex-end",
                    alignItems: "center",
                    width: "100%"
                  }}
                >
                  <IconButton
                    aria-label="delete"
                    onClick={() => dispatch(REMOVE_PLANT({ id: item.id }))}
                  >
                    <ClearRoundedIcon />
                  </IconButton>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Container>
  );
}
