import StarIcon from "@mui/icons-material/Star";
import StarBorderIcon from "@mui/icons-material/StarBorder";
import { Box} from "@mui/material";
export default function Rating({ rating }) {
  const totalstars = [1, 2, 3, 4, 5];
  return (
    <Box>
      {totalstars.map((star, i) =>
        star <= rating ? (
          <StarIcon key={i} sx={{fontSize: 16, color: "gold"}}></StarIcon>
        ) : (
          <StarBorderIcon key={i} sx={{fontSize: 16, color: "gray"}}></StarBorderIcon>
        )
      )}
    </Box>
  );
}
