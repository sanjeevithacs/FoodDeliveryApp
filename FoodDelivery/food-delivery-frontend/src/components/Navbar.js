import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Button, Container, Box } from '@mui/material';
import LocalPizzaIcon from '@mui/icons-material/LocalPizza';

const Navbar = () => {
  return (
    <AppBar position="static" sx={{ mb: 4 }}>
      <Container maxWidth="xl">
        <Toolbar disableGutters>
          <LocalPizzaIcon sx={{ display: { xs: 'none', md: 'flex' }, mr: 1 }} />
          <Typography
            variant="h6"
            noWrap
            component={RouterLink}
            to="/"
            sx={{
              mr: 2,
              display: { xs: 'none', md: 'flex' },
              fontWeight: 700,
              color: 'inherit',
              textDecoration: 'none',
            }}
          >
            FoodExpress
          </Typography>

          <Box sx={{ flexGrow: 1, display: 'flex', justifyContent: 'flex-end' }}>
            <Button
              component={RouterLink}
              to="/menu"
              sx={{ my: 2, color: 'white', display: 'block' }}
            >
              Menu
            </Button>
            <Button
              component={RouterLink}
              to="/cart"
              sx={{ my: 2, color: 'white', display: 'block' }}
            >
              Cart
            </Button>
            <Button
              component={RouterLink}
              to="/login"
              sx={{ my: 2, color: 'white', display: 'block' }}
            >
              Login
            </Button>
            <Button
              component={RouterLink}
              to="/register"
              variant="outlined"
              sx={{ my: 2, ml: 2, color: 'white', borderColor: 'white' }}
            >
              Sign Up
            </Button>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Navbar;
