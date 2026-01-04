import React, { useState } from "react";
import { Container, Button, Grid, TextField, Typography, Box } from "@mui/material";


const initialValues = {
  fullName: "",
  username: "",
  age: "",
  email: "",
  password: "",
  bio: "",
};

export default function GridTextFields() {
  const [formValues, setFormValues] = useState(initialValues);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormValues({ ...formValues, [name]: value });
  };

  const handleReset = () => {
    setFormValues(initialValues);
  };

  return (
    <Container maxWidth="lg" sx={{ minHeight: "100vh", py: 4 }}>
      <Typography sx={{ textAlign: "center", mb: 4 }} variant="h3">
        Create your Account
      </Typography>

      <Grid container spacing={3}>
        <Grid size={{ md: 4, sm: 12 }}>
          <TextField 
            name="fullName" 
            label="Full Name" 
            fullWidth 
            value={formValues.fullName} 
            onChange={handleChange} 
          />
        </Grid>
        <Grid size={{ md: 4, sm: 12 }}>
          <TextField 
            name="username" 
            label="Username" 
            fullWidth 
            value={formValues.username} 
            onChange={handleChange} 
          />
        </Grid>
        <Grid size={{ md: 4, sm: 12 }}>
          <TextField 
            name="age" 
            label="Age" 
            fullWidth 
            value={formValues.age} 
            onChange={handleChange} 
          />
        </Grid>
        <Grid size={{ md: 6, sm: 12 }}>
          <TextField 
            name="email" 
            label="Email" 
            fullWidth 
            value={formValues.email} 
            onChange={handleChange} 
          />
        </Grid>
        <Grid size={{ md: 6, sm: 12 }}>
          <TextField 
            name="password" 
            type="password" 
            label="Password" 
            fullWidth 
            value={formValues.password} 
            onChange={handleChange} 
          />
        </Grid>
        <Grid size={12}>
          <TextField 
            name="bio" 
            variant="outlined" 
            multiline 
            rows={3} 
            label="Bio" 
            fullWidth 
            value={formValues.bio} 
            onChange={handleChange} 
          />
        </Grid>
      </Grid>

      <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
        <Button
          onClick={handleReset}
          variant="contained"
          size="large"
          sx={{
            bgcolor: "purple",
            width: { xs: "100%", md: "50%" }, 
            borderRadius: "10px",
            "&:hover": { bgcolor: "rebeccapurple" }
          }}
        >
          Sign up
        </Button>
      </Box>
    </Container>
  );
}