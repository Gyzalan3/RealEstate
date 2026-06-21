import { AppBar, Button, Stack, Avatar, Menu, MenuItem, Typography, useScrollTrigger, Slide } from '@mui/material';
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../../store/authSlice';
import { AppDispatch, RootState } from '../../../store';
import { useNavigate } from 'react-router-dom';


const HideOnScroll = ({ children }: { children: React.ReactElement }) => {
  const trigger = useScrollTrigger();
  return (
    <Slide appear={false} direction="down" in={!trigger}>
      {children}
    </Slide>
  );
};

export const AppbarHeight = 74;

const CustomAppbar = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { user } = useSelector((state: RootState) => state.auth);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleLogout = () => { dispatch(logout()); setAnchorEl(null); navigate('/login'); };

  return (
    <HideOnScroll>
      <AppBar position="fixed" sx={{ height: `${AppbarHeight}px` }}>
        <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ px: 2, height: '100%' }}>
          <Stack direction="row" alignItems="center" gap="30px">
            <Avatar alt="Logo" src="./logo_praktika.png"
              sx={{ height: 95, width: 'auto', marginRight: 5, padding: '.2px', marginBottom: 1, cursor: 'pointer' }}
              onClick={() => navigate('/home')} />
            <Button variant="text" sx={{ color: 'black', fontWeight: 'bold', backgroundColor: 'white', '&:hover': { color: '#045bb1' } }}
              onClick={() => navigate('/rent')}>Rent a House</Button>
            <Button variant="text" sx={{ color: 'black', fontWeight: 'bold', backgroundColor: 'white', '&:hover': { color: '#045bb1' } }}
              onClick={() => navigate('/favorites')}>Favourites</Button>
          </Stack>

          {user ? (
            <>
              <Button variant="contained" onClick={(e) => setAnchorEl(e.currentTarget)}>
                {user.firstName || user.username}
              </Button>
              <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={() => setAnchorEl(null)}>
                <MenuItem onClick={() => { navigate('/profile'); setAnchorEl(null); }}>Profil</MenuItem>
                <MenuItem onClick={handleLogout}><Typography color="error">Kijelentkezés</Typography></MenuItem>
              </Menu>
            </>
          ) : (
            <Button variant="contained" onClick={() => navigate('/login')}>Login</Button>
          )}
        </Stack>
      </AppBar>
    </HideOnScroll>
  );
};

export default CustomAppbar;