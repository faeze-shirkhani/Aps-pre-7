import { Stack, Button, styled } from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import { purple } from "@mui/material/colors";


const CustomButton = styled(Button)(({ theme }) => ({
  color: "white",
  paddingTop: ".5rem",
  paddingBottom: ".5rem",
  paddingLeft: "2rem",
  paddingRight: "2rem",
  backgroundColor: purple[500], 

  "&:hover": {

    backgroundColor: purple[300], 
  },

  "&.Mui-disabled": {
    backgroundColor: theme.palette.action.disabledBackground,
  }
}));

export default function AlignedButtons() {
  return (
    <Stack direction="row" gap={2}>
      <CustomButton variant="contained" disabled>
        Disabled
      </CustomButton>
      
      <CustomButton startIcon={<PersonIcon />} variant="contained">
        Button
      </CustomButton>
      
      <CustomButton
        href="https://example.com"
        target="_blank"
        rel="noopener noreferrer"
        variant="contained"
      >
        Go to Website
      </CustomButton>
    </Stack>
  );
}