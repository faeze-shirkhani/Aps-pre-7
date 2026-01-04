import { createTheme, ThemeProvider} from "@mui/material";
import { Container, Button, Stack, Typography } from '@mui/material';

const myCustomTheme = createTheme({
  palette: {
    primary: {
      main: "#E3D026",
    },
    secondary: {
      main: "#f50057",
    },
    success: {
      main: "#6a1b9a",
    },
  },
});

export default function ThemedApp() {
  return (
    <ThemeProvider theme={myCustomTheme}>
      <Container sx={{ textAlign: 'center', mt: 5 }}>
        <Typography variant="h4" gutterBottom>
          Custom Theme Component
        </Typography>
        
     
        <Stack direction="row" spacing={2} justifyContent="center">
          
          <Button variant="contained" color="primary">
            Primary Button
          </Button>

          <Button variant="contained" color="secondary">
            Secondary Button
          </Button>
          <Button variant="contained" color="success">
            Success Button
          </Button>

        </Stack>
      </Container>
    </ThemeProvider>
  );
}
