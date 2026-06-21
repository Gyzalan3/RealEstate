import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/layout/Layout';
import {
  Box,
  Card,
  CardContent,
  CardMedia,
  CardActionArea,
  Chip,
  Grid,
  InputAdornment,
  MenuItem,
  Select,
  Slider,
  Stack,
  TextField,
  Typography,
  FormControl,
  InputLabel,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import BedIcon from '@mui/icons-material/Bed';
import SquareFootIcon from '@mui/icons-material/SquareFoot';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import FavoriteIcon from '@mui/icons-material/Favorite';
import IconButton from '@mui/material/IconButton';


// --- Mock adatok ---
const mockHouses = [
  {
    id: 1,
    title: 'Modern Lakás a Belvárosban',
    location: 'Budapest, V. kerület',
    price: 350000,
    rooms: 3,
    size: 85,
    type: 'apartment',
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600&q=80',
    tags: ['Erkély', 'Parkírozó'],
  },
  {
    id: 2,
    title: 'Tágas Családi Ház',
    location: 'Budaörs',
    price: 520000,
    rooms: 5,
    size: 160,
    type: 'house',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=600&q=80',
    tags: ['Kert', 'Garázs'],
  },
  {
    id: 3,
    title: 'Stúdió Apartman',
    location: 'Budapest, VII. kerület',
    price: 180000,
    rooms: 1,
    size: 38,
    type: 'studio',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&q=80',
    tags: ['Bútorozva', 'Légkondicionáló'],
  },
  {
    id: 4,
    title: 'Penthouse Panorámával',
    location: 'Budapest, I. kerület',
    price: 890000,
    rooms: 4,
    size: 130,
    type: 'apartment',
    image: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=600&q=80',
    tags: ['Terasz', 'Lift', 'Portaszolgálat'],
  },
  {
    id: 5,
    title: 'Vidéki Nyaraló',
    location: 'Balaton, Siófok',
    price: 290000,
    rooms: 4,
    size: 110,
    type: 'house',
    image: 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=600&q=80',
    tags: ['Kert', 'Grillezési lehetőség'],
  },
  {
    id: 6,
    title: 'Újépítésű Lakás',
    location: 'Debrecen, Belváros',
    price: 230000,
    rooms: 2,
    size: 58,
    type: 'apartment',
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&q=80',
    tags: ['Új', 'Parkoló'],
  },
];

const typeLabels: Record<string, string> = {
  all: 'Összes',
  apartment: 'Lakás',
  house: 'Ház',
  studio: 'Stúdió',
};

const RentPage = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [type, setType] = useState('all');
  const [priceRange, setPriceRange] = useState<number[]>([0, 1000000]);
  const [minRooms, setMinRooms] = useState(0);
  const [favorites, setFavorites] = useState<number[]>([]);

  const toggleFavorite = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  const filtered = mockHouses.filter((h) => {
    const matchSearch =
      h.title.toLowerCase().includes(search.toLowerCase()) ||
      h.location.toLowerCase().includes(search.toLowerCase());
    const matchType = type === 'all' || h.type === type;
    const matchPrice = h.price >= priceRange[0] && h.price <= priceRange[1];
    const matchRooms = h.rooms >= minRooms;
    return matchSearch && matchType && matchPrice && matchRooms;
  });

  return (
    <Layout>
      <Box sx={{ px: { xs: 2, md: 5 }, py: 3, minHeight: '100%' }}>
        {/* Fejléc */}
        <Typography
          variant="h4"
          fontWeight="bold"
          sx={{ mb: 1, color: 'text.primary' }}
        >
          Bérleti ajánlatok
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
          {filtered.length} ingatlan található
        </Typography>

        {/* Szűrők */}
        <Box
          sx={{
            backgroundColor: 'white',
            borderRadius: 3,
            p: 3,
            mb: 4,
            boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
          }}
        >
          <Grid container spacing={2} alignItems="center">
            {/* Keresés */}
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                placeholder="Keresés cím vagy helyszín alapján..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon sx={{ color: '#045bb1' }} />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  '& .MuiOutlinedInput-root .MuiOutlinedInput-notchedOutline': {
                    borderColor: '#cdcdcd',
                  },
                  '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline':
                    { borderColor: '#045bb1' },
                }}
              />
            </Grid>

            {/* Típus */}
            <Grid item xs={12} sm={6} md={2}>
              <FormControl fullWidth>
                <InputLabel>Típus</InputLabel>
                <Select
                  value={type}
                  label="Típus"
                  onChange={(e) => setType(e.target.value)}
                  sx={{
                    '& .MuiOutlinedInput-notchedOutline': { borderColor: '#cdcdcd' },
                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                      borderColor: '#045bb1',
                    },
                  }}
                >
                  {Object.entries(typeLabels).map(([val, label]) => (
                    <MenuItem key={val} value={val}>
                      {label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            {/* Min szobák */}
            <Grid item xs={12} sm={6} md={2}>
              <FormControl fullWidth>
                <InputLabel>Min. szobák</InputLabel>
                <Select
                  value={minRooms}
                  label="Min. szobák"
                  onChange={(e) => setMinRooms(Number(e.target.value))}
                  sx={{
                    '& .MuiOutlinedInput-notchedOutline': { borderColor: '#cdcdcd' },
                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                      borderColor: '#045bb1',
                    },
                  }}
                >
                  {[0, 1, 2, 3, 4, 5].map((n) => (
                    <MenuItem key={n} value={n}>
                      {n === 0 ? 'Bármennyi' : `${n}+`}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            {/* Ár csúszka */}
            <Grid item xs={12} md={4}>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                Ár: {priceRange[0].toLocaleString()} – {priceRange[1].toLocaleString()} Ft/hó
              </Typography>
              <Slider
                value={priceRange}
                onChange={(_, val) => setPriceRange(val as number[])}
                min={0}
                max={1000000}
                step={10000}
                sx={{ color: '#045bb1' }}
              />
            </Grid>
          </Grid>
        </Box>

        {/* Kártya lista */}
        {filtered.length === 0 ? (
          <Stack alignItems="center" justifyContent="center" sx={{ py: 8 }}>
            <Typography variant="h6" color="text.secondary">
              Nincs találat a megadott feltételekre.
            </Typography>
          </Stack>
        ) : (
          <Grid container spacing={3}>
            {filtered.map((house) => (
              <Grid item xs={12} sm={6} lg={4} key={house.id}>
                <Card
                  elevation={3}
                  sx={{
                    borderRadius: 3,
                    overflow: 'hidden',
                    transition: 'transform 0.2s, box-shadow 0.2s',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: '0 8px 24px rgba(4,91,177,0.15)',
                    },
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  <CardActionArea
                    onClick={() => navigate(`/rent/${house.id}`)}
                    sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', alignItems: 'stretch' }}
                  >
                    <Box sx={{ position: 'relative' }}>
                      <CardMedia
                        component="img"
                        height="200"
                        image={house.image}
                        alt={house.title}
                      />
                      {/* Kedvenc gomb */}
                      <IconButton
                        onClick={(e) => toggleFavorite(house.id, e)}
                        sx={{
                          position: 'absolute',
                          top: 8,
                          right: 8,
                          backgroundColor: 'rgba(255,255,255,0.9)',
                          '&:hover': { backgroundColor: 'white' },
                        }}
                        size="small"
                      >
                        {favorites.includes(house.id) ? (
                          <FavoriteIcon sx={{ color: '#e53935' }} fontSize="small" />
                        ) : (
                          <FavoriteBorderIcon fontSize="small" />
                        )}
                      </IconButton>
                      {/* Típus badge */}
                      <Chip
                        label={typeLabels[house.type]}
                        size="small"
                        sx={{
                          position: 'absolute',
                          top: 8,
                          left: 8,
                          backgroundColor: '#045bb1',
                          color: 'white',
                          fontWeight: 'bold',
                          fontSize: '0.7rem',
                        }}
                      />
                    </Box>

                    <CardContent sx={{ flexGrow: 1 }}>
                      <Typography variant="h6" fontWeight="bold" gutterBottom noWrap>
                        {house.title}
                      </Typography>

                      <Stack direction="row" alignItems="center" gap={0.5} sx={{ mb: 1 }}>
                        <LocationOnIcon sx={{ fontSize: 16, color: '#757575' }} />
                        <Typography variant="body2" color="text.secondary">
                          {house.location}
                        </Typography>
                      </Stack>

                      <Stack direction="row" gap={2} sx={{ mb: 2 }}>
                        <Stack direction="row" alignItems="center" gap={0.5}>
                          <BedIcon sx={{ fontSize: 16, color: '#757575' }} />
                          <Typography variant="body2" color="text.secondary">
                            {house.rooms} szoba
                          </Typography>
                        </Stack>
                        <Stack direction="row" alignItems="center" gap={0.5}>
                          <SquareFootIcon sx={{ fontSize: 16, color: '#757575' }} />
                          <Typography variant="body2" color="text.secondary">
                            {house.size} m²
                          </Typography>
                        </Stack>
                      </Stack>

                      <Stack direction="row" flexWrap="wrap" gap={0.5} sx={{ mb: 2 }}>
                        {house.tags.map((tag) => (
                          <Chip
                            key={tag}
                            label={tag}
                            size="small"
                            variant="outlined"
                            sx={{ borderColor: '#cdcdcd', fontSize: '0.7rem' }}
                          />
                        ))}
                      </Stack>

                      <Typography
                        variant="h6"
                        fontWeight="bold"
                        sx={{ color: '#045bb1' }}
                      >
                        {house.price.toLocaleString()} Ft
                        <Typography component="span" variant="body2" color="text.secondary">
                          {' '}/hó
                        </Typography>
                      </Typography>
                    </CardContent>
                  </CardActionArea>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}
      </Box>
    </Layout>
  );
};

export default RentPage;
