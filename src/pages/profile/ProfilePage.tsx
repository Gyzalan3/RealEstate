import React, { useState } from 'react';
import Layout from '../../components/layout/Layout';
import { Stack, Paper, Typography, TextField, Button, Alert, CircularProgress } from '@mui/material';
import { theme } from '../../theme/theme';
import { useDispatch, useSelector } from 'react-redux';
import { logout, updateProfile } from '../../store/authSlice';
import { AppDispatch, RootState } from '../../store';
import { useNavigate } from 'react-router-dom';

const ProfilePage = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { user, loading } = useSelector((state: RootState) => state.auth);
  const [form, setForm] = useState({ username: user?.username || '', firstName: user?.firstName || '', lastName: user?.lastName || '', password: '' });
  const [success, setSuccess] = useState('');

  const handleChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSave = async () => {
    await dispatch(updateProfile({ username: form.username, firstName: form.firstName, lastName: form.lastName, ...(form.password && { password: form.password }) }));
    setSuccess('Sikeresen mentve!');
    setTimeout(() => setSuccess(''), 2000);
  };

  const handleLogout = () => { dispatch(logout()); navigate('/login'); };

  const fieldSx = {
    width: '100%',
    '& .MuiOutlinedInput-root .MuiOutlinedInput-notchedOutline': { borderColor: theme.palette.primary.light, borderWidth: 1 },
    '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: theme.palette.primary.light },
  };

  return (
    <Layout>
      <Stack width="100%" height="100%" alignItems="center" justifyContent="center">
        <Paper elevation={5} sx={{ width: 500, p: 4, borderRadius: 4 }}>
          <Stack alignItems="center" gap={2}>
            <Typography variant="h4" sx={{ mb: 1 }}>Profil</Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              {user?.firstName} {user?.lastName} · {user?.role}
            </Typography>
            {success && <Alert severity="success" sx={{ width: '100%' }}>{success}</Alert>}
            <Stack direction="row" gap={2} width="100%">
              <TextField fullWidth placeholder="First name" value={form.firstName} onChange={handleChange('firstName')} sx={fieldSx} />
              <TextField fullWidth placeholder="Last name" value={form.lastName} onChange={handleChange('lastName')} sx={fieldSx} />
            </Stack>
            <TextField placeholder="Username" value={form.username} onChange={handleChange('username')} sx={fieldSx} />
            <TextField placeholder="Új jelszó (opcionális)" type="password" value={form.password} onChange={handleChange('password')} sx={fieldSx} />
            <Stack direction="row" spacing={2} width="100%">
              <Button fullWidth variant="contained" sx={{ mt: 3, backgroundColor: 'red' }} onClick={handleLogout}>Kijelentkezés</Button>
              <Button fullWidth variant="contained" sx={{ mt: 3, backgroundColor: 'green' }} onClick={handleSave} disabled={loading}>
                {loading ? <CircularProgress size={24} color="inherit" /> : 'Mentés'}
              </Button>
            </Stack>
          </Stack>
        </Paper>
      </Stack>
    </Layout>
  );
};

export default ProfilePage;
