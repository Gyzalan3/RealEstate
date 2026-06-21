import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Layout from '../../../components/layout/Layout';
import {
  Box,
  Button,
  Chip,
  Divider,
  Grid,
  Stack,
  Typography,
  Paper,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import BedIcon from '@mui/icons-material/Bed';
import SquareFootIcon from '@mui/icons-material/SquareFoot';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import FavoriteIcon from '@mui/icons-material/Favorite';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';

// Ugyanazok a mock adatok mint RentPage-ben
const mockHouses = [
  {
    id: 1,
    title: 'Modern Lakás a Belvárosban',
    location: 'Budapest, V. kerület',
    address: 'Budapest, Váci utca 12., V. kerület',
    price: 350000,
    rooms: 3,
    size: 85,
    floor: 3,
    type: 'apartment',
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80',
    tags: ['Erkély', 'Parkírozó'],
    description:
      'Gyönyörű, felújított lakás Budapest szívében. A lakás 3 szobából, tágas nappalival, modern konyhával és 2 fürdőszobával rendelkezik. Kiváló közlekedési lehetőségek, metro közelség. Bútorozva, azonnal beköltözhető.',
    contact: { name: 'Nagy János', phone: '+36 30 123 4567', email: 'nagy.janos@email.hu' },
    available: '2024. február 1.',
  },
  {
    id: 2,
    title: 'Tágas Családi Ház',
    location: 'Budaörs',
    address: 'Budaörs, Virág utca 5.',
    price: 520000,
    rooms: 5,
    size: 160,
    floor: 0,
    type: 'house',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&q=80',
    tags: ['Kert', 'Garázs'],
    description:
      'Csendes, zöld környezetben lévő tágas családi ház. Nagy kerttel, beépített garázzsal, korszerű fűtési rendszerrel. Kiváló a gyermekes családoknak, közel iskolák és óvodák.',
    contact: { name: 'Kiss Mária', phone: '+36 70 987 6543', email: 'kiss.maria@email.hu' },
    available: '2024. január 15.',
  },
  {
    id: 3,
    title: 'Stúdió Apartman',
    location: 'Budapest, VII. kerület',
    address: 'Budapest, Dohány utca 8., VII. kerület',
    price: 180000,
    rooms: 1,
    size: 38,
    floor: 2,
    type: 'studio',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80',
    tags: ['Bútorozva', 'Légkondicionáló'],
    description:
      'Hangulatos stúdió apartman a zsidónegyedben. Teljesen felszerelt konyha, légkondicionáló, gyors internet. Ideális egyedülállók vagy párok számára. Rövid távú bérlés is lehetséges.',
    contact: { name: 'Szabó Péter', phone: '+36 20 555 1234', email: 'szabo.peter@email.hu' },
    available: '2024. február 1.',
  },
  {
    id: 4,
    title: 'Penthouse Panorámával',
    location: 'Budapest, I. kerület',
    address: 'Budapest, Várhegy utca 3., I. kerület',
    price: 890000,
    rooms: 4,
    size: 130,
    floor: 8,
    type: 'apartment',
    image: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&q=80',
    tags: ['Terasz', 'Lift', 'Portaszolgálat'],
    description:
      'Exkluzív penthouse lakás Budavárban, lenyűgöző panorámával. Hatalmas terasz, prémium berendezés, 24 órás portaszolgálat. Igazi luxus a főváros legszebb pontján.',
    contact: { name: 'Varga Éva', phone: '+36 30 999 8888', email: 'varga.eva@luxrealty.hu' },
    available: '2024. március 1.',
  },
  {
    id: 5,
    title: 'Vidéki Nyaraló',
    location: 'Balaton, Siófok',
    address: 'Siófok, Strand utca 22.',
    price: 290000,
    rooms: 4,
    size: 110,
    floor: 0,
    type: 'house',
    image: 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=800&q=80',
    tags: ['Kert', 'Grillezési lehetőség'],
    description:
      'Balatontól 5 percre lévő vidéki nyaraló. Tágas kert, grillezési lehetőség, fedett terasz. Tökéletes nyári kikapcsolódásra, de télen is lakható.',
    contact: { name: 'Horváth Zoltán', phone: '+36 70 111 2222', email: 'horvath.z@email.hu' },
    available: '2024. május 1.',
  },
  {
    id: 6,
    title: 'Újépítésű Lakás',
    location: 'Debrecen, Belváros',
    address: 'Debrecen, Piac utca 44.',
    price: 230000,
    rooms: 2,
    size: 58,
    floor: 1,
    type: 'apartment',
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80',
    tags: ['Új', 'Parkoló'],
    description:
      'Teljesen új építésű, soha nem lakott lakás Debrecen belvárosában. Modern anyagok, energiatakarékos megoldások, saját parkolóhely. A-energiaosztályú ingatlan.',
    contact: { name: 'Tóth Anita', phone: '+36 52 333 4444', email: 'toth.anita@debingatlan.hu' },
    available: '2024. január 1.',
  },
];

const typeLabels: Record<string, string> = {
  apartment: 'Lakás',
  house: 'Ház',
  studio: 'Stúdió',
};

const RentDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [favorite, setFavorite] = useState(false);

  const house = mockHouses.find((h) => h.id === Number(id));

  if (!house) {
    return (
      <Layout>
        <Stack alignItems="center" justifyContent="center" sx={{ height: '60vh' }}>
          <Typography variant="h5" color="text.secondary">
            Ingatlan nem található.
          </Typography>
          <Button sx={{ mt: 3 }} variant="contained" onClick={() => navigate('/rent')}>
            Vissza a listához
          </Button>
        </Stack>
      </Layout>
    );
  }

  return (
    <Layout>
      <Box sx={{ px: { xs: 2, md: 5 }, py: 3 }}>
        {/* Vissza gomb */}
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate('/rent')}
          variant="text"
          sx={{
            mb: 3,
            color: '#045bb1',
            backgroundColor: 'transparent',
            '&:hover': { backgroundColor: 'rgba(4,91,177,0.08)' },
          }}
        >
          Vissza a listához
        </Button>

        <Grid container spacing={4}>
          {/* Bal oldal: kép + leírás */}
          <Grid item xs={12} md={8}>
            <Box sx={{ position: 'relative', borderRadius: 3, overflow: 'hidden', mb: 3 }}>
              <img
                src={house.image}
                alt={house.title}
                style={{ width: '100%', height: 400, objectFit: 'cover', display: 'block' }}
              />
              <Chip
                label={typeLabels[house.type] ?? house.type}
                sx={{
                  position: 'absolute',
                  top: 16,
                  left: 16,
                  backgroundColor: '#045bb1',
                  color: 'white',
                  fontWeight: 'bold',
                }}
              />
            </Box>

            {/* Cím + alapadatok */}
            <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 1 }}>
              <Typography variant="h4" fontWeight="bold">
                {house.title}
              </Typography>
              <Box
                onClick={() => setFavorite(!favorite)}
                sx={{ cursor: 'pointer', color: favorite ? '#e53935' : '#757575', mt: 0.5 }}
              >
                {favorite ? <FavoriteIcon fontSize="large" /> : <FavoriteBorderIcon fontSize="large" />}
              </Box>
            </Stack>

            <Stack direction="row" alignItems="center" gap={0.5} sx={{ mb: 2 }}>
              <LocationOnIcon sx={{ fontSize: 18, color: '#757575' }} />
              <Typography color="text.secondary">{house.address}</Typography>
            </Stack>

            <Stack direction="row" gap={3} sx={{ mb: 3 }}>
              <Stack direction="row" alignItems="center" gap={0.5}>
                <BedIcon sx={{ color: '#757575' }} />
                <Typography>{house.rooms} szoba</Typography>
              </Stack>
              <Stack direction="row" alignItems="center" gap={0.5}>
                <SquareFootIcon sx={{ color: '#757575' }} />
                <Typography>{house.size} m²</Typography>
              </Stack>
              {house.floor > 0 && (
                <Typography color="text.secondary">{house.floor}. emelet</Typography>
              )}
            </Stack>

            <Stack direction="row" flexWrap="wrap" gap={1} sx={{ mb: 3 }}>
              {house.tags.map((tag) => (
                <Chip key={tag} label={tag} variant="outlined" sx={{ borderColor: '#045bb1', color: '#045bb1' }} />
              ))}
            </Stack>

            <Divider sx={{ mb: 3 }} />

            <Typography variant="h6" fontWeight="bold" sx={{ mb: 1 }}>
              Leírás
            </Typography>
            <Typography color="text.secondary" sx={{ lineHeight: 1.8 }}>
              {house.description}
            </Typography>
          </Grid>

          {/* Jobb oldal: ár + kapcsolat */}
          <Grid item xs={12} md={4}>
            <Paper elevation={4} sx={{ borderRadius: 3, p: 3, position: 'sticky', top: 90 }}>
              <Typography variant="h4" fontWeight="bold" sx={{ color: '#045bb1', mb: 0.5 }}>
                {house.price.toLocaleString()} Ft
              </Typography>
              <Typography color="text.secondary" sx={{ mb: 3 }}>
                / hónap
              </Typography>

              <Divider sx={{ mb: 3 }} />

              <Stack direction="row" alignItems="center" gap={1} sx={{ mb: 2 }}>
                <CalendarMonthIcon sx={{ color: '#757575' }} />
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Beköltözés
                  </Typography>
                  <Typography fontWeight="bold">{house.available}</Typography>
                </Box>
              </Stack>

              <Divider sx={{ mb: 3 }} />

              <Typography variant="subtitle1" fontWeight="bold" sx={{ mb: 2 }}>
                Kapcsolat
              </Typography>
              <Typography fontWeight="bold" sx={{ mb: 1 }}>
                {house.contact.name}
              </Typography>
              <Stack direction="row" alignItems="center" gap={1} sx={{ mb: 1 }}>
                <PhoneIcon sx={{ fontSize: 16, color: '#757575' }} />
                <Typography variant="body2" color="text.secondary">
                  {house.contact.phone}
                </Typography>
              </Stack>
              <Stack direction="row" alignItems="center" gap={1} sx={{ mb: 3 }}>
                <EmailIcon sx={{ fontSize: 16, color: '#757575' }} />
                <Typography variant="body2" color="text.secondary">
                  {house.contact.email}
                </Typography>
              </Stack>

              <Button fullWidth variant="contained" sx={{ mb: 2 }}>
                Érdeklődöm
              </Button>
              <Button
                fullWidth
                variant="outlined"
                sx={{
                  borderColor: '#045bb1',
                  color: '#045bb1',
                  backgroundColor: 'transparent',
                  '&:hover': { backgroundColor: 'rgba(4,91,177,0.08)' },
                }}
              >
                Időpontot kérek
              </Button>
            </Paper>
          </Grid>
        </Grid>
      </Box>
    </Layout>
  );
};

export default RentDetail;
