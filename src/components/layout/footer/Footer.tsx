import { Box, Grid, Stack, Typography, IconButton, Divider } from '@mui/material';
import React from 'react';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import YouTubeIcon from '@mui/icons-material/YouTube';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';

const Footer = () => {
  return (
    <Box sx={{
      backgroundColor: '#1a1a2e',
      color: 'white',
      width: '100%',
      borderTop: '1px solid #e0e0e0',
    }}>
      <Box sx={{ px: { xs: 3, md: 8 }, py: 5 }}>
        <Grid container spacing={4}>

          {/* 1. oszlop: Oldalak */}
          <Grid item xs={12} sm={4}>
            <Typography variant="subtitle1" fontWeight="bold" sx={{ mb: 2, color: '#cdcdcd', textTransform: 'uppercase', letterSpacing: 1 }}>
              Oldalak
            </Typography>
            <Stack gap={1}>
              {['Rent a House', 'Favourites', 'Login', 'Sign Up', 'Profile'].map((item) => (
                <Typography
                  key={item}
                  variant="body2"
                  sx={{
                    color: '#aaaaaa',
                    cursor: 'pointer',
                    '&:hover': { color: 'white' },
                    transition: 'color 0.2s',
                  }}
                >
                  {item}
                </Typography>
              ))}
            </Stack>
          </Grid>

          {/* 2. oszlop: Közösségi média */}
          <Grid item xs={12} sm={4}>
            <Typography variant="subtitle1" fontWeight="bold" sx={{ mb: 2, color: '#cdcdcd', textTransform: 'uppercase', letterSpacing: 1 }}>
              Kövess minket
            </Typography>
            <Stack direction="row" gap={1} sx={{ mb: 2 }}>
              <IconButton sx={{ color: '#aaaaaa', '&:hover': { color: '#1877f2' }, p: 0.5 }}>
                <FacebookIcon />
              </IconButton>
              <IconButton sx={{ color: '#aaaaaa', '&:hover': { color: '#e4405f' }, p: 0.5 }}>
                <InstagramIcon />
              </IconButton>
              <IconButton sx={{ color: '#aaaaaa', '&:hover': { color: '#ff0000' }, p: 0.5 }}>
                <YouTubeIcon />
              </IconButton>
            </Stack>
            <Typography variant="body2" sx={{ color: '#aaaaaa' }}>
              Kövesd oldalunkat a legújabb ajánlatokért és hírekért!
            </Typography>
          </Grid>

          {/* 3. oszlop: Elérhetőség */}
          <Grid item xs={12} sm={4}>
            <Typography variant="subtitle1" fontWeight="bold" sx={{ mb: 2, color: '#cdcdcd', textTransform: 'uppercase', letterSpacing: 1 }}>
              Kapcsolat
            </Typography>
            <Stack gap={1.5}>
              <Stack direction="row" alignItems="center" gap={1}>
                <LocationOnIcon sx={{ fontSize: 18, color: '#045bb1' }} />
                <Typography variant="body2" sx={{ color: '#aaaaaa' }}>
                  Budapest, Váci utca 1., 1052
                </Typography>
              </Stack>
              <Stack direction="row" alignItems="center" gap={1}>
                <EmailIcon sx={{ fontSize: 18, color: '#045bb1' }} />
                <Typography variant="body2" sx={{ color: '#aaaaaa' }}>
                  info@zenkox.hu
                </Typography>
              </Stack>
              <Stack direction="row" alignItems="center" gap={1}>
                <PhoneIcon sx={{ fontSize: 18, color: '#045bb1' }} />
                <Typography variant="body2" sx={{ color: '#aaaaaa' }}>
                  +36 1 234 5678
                </Typography>
              </Stack>
            </Stack>
          </Grid>

        </Grid>
      </Box>

      <Divider sx={{ borderColor: '#333' }} />
      <Box sx={{ py: 2, textAlign: 'center' }}>
        <Typography variant="body2" sx={{ color: '#666' }}>
          © 2024 Zenkox Projekt. Minden jog fenntartva.
        </Typography>
      </Box>
    </Box>
  );
};

export default Footer;