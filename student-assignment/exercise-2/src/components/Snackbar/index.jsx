import { Snackbar, Fade, Slide, Alert } from "@mui/material";

export default function ShowSnackbar({ handleClose, state }) {
  return (
    <Snackbar
      open={state.open}
      onClose={handleClose}
      slots={{ transition: state.Transition }}
      key={state.key}
      autoHideDuration={2000}
    >
      <Alert severity="success" variant="filled" sx={{ width: "100%" }}>
        Plant added to basket shop!
      </Alert>
    </Snackbar>
  );
}
