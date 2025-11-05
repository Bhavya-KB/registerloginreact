
import React, { useEffect, useState } from "react";
import { Box, Typography, Button, Container } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const [loggedInUser, setLoggedInUser] = useState(null);
  const navigate = useNavigate();


  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    navigate("/");
  };

  return (
    <Container >
      <Box
        sx={{
          mt: 10,
          textAlign: "center",
          bgcolor: "#f9f9f9",
          p: 4,
          borderRadius: 3,
          boxShadow: 3,
        }}
      >
        

          <>
            <Typography variant="h6">
              Hello, username
            </Typography>
            

            <Button
              variant="contained"
              color="primary"
              
              onClick={handleLogout}
            >
              Logout
            </Button>
          </>
       
      </Box>
    </Container>
  );
}

    


