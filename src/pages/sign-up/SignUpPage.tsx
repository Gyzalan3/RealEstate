import React, { useState, useEffect } from 'react';
import Layout from '../../components/layout/Layout';
import { Stack, Paper, Typography, TextField, Button, Alert, CircularProgress } from '@mui/material';
import { theme } from '../../theme/theme';
import { useDispatch, useSelector } from 'react-redux';
import { register, clearError } from '../../store/authSlice';
import { AppDispatch, RootState } from '../../store';
import { useNavigate } from 'react-router-dom';

const SignUpPage = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { loading, error, user } = useSelector((state: RootState) => state.auth);
  const [form, setForm] = useState({ firstName: '', lastName: '', username: '', email: '', password: '', confirmPassword: '' });
  const [localError, setLocalError] = useState('');

  useEffect(() => { if (user) navigate('/rent'); }, [user, navigate]);
  useEffect(() => { return () => { dispatch(clearError()); }; }, [dispatch]);

  const handleChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleRegister = () => {
    setLocalError('');
    if (!form.username || !form.email || !form.password) return setLocalError('Kérlek töltsd ki az összes mezőt');
    if (form.password !== form.confirmPassword) return setLocalError('A jelszavak nem egyeznek');
    dispatch(register({ username: form.username, email: form.email, password: form.password, firstName: form.firstName, lastName: form.lastName }));
  };

  const fieldSx = {
    '& .MuiOutlinedInput-root .MuiOutlinedInput-notchedOutline': { borderColor: theme.palette.primary.light, borderWidth: 1 },
    '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: theme.palette.primary.light },
  };

  return (
    <Layout>
      <Stack width="100%" height="100%" alignItems="center" justifyContent="center">
        <Paper elevation={5} sx={{ width: 500, p: 4, borderRadius: 4 }}>
          <Stack alignItems="center" gap={2}>
            <Typography variant="h4" sx={{ mb: 3 }}>Sign Up</Typography>
            {(error || localError) && <Alert severity="error" sx={{ width: '100%' }}>{localError || error}</Alert>}
            <Stack direction="row" gap={2} width="100%">
              <TextField fullWidth placeholder="First name" value={form.firstName} onChange={handleChange('firstName')} sx={fieldSx} />
              <TextField fullWidth placeholder="Last name" value={form.lastName} onChange={handleChange('lastName')} sx={fieldSx} />
            </Stack>
            <TextField fullWidth placeholder="Username" value={form.username} onChange={handleChange('username')} sx={fieldSx} />
            <TextField fullWidth placeholder="Email" type="email" value={form.email} onChange={handleChange('email')} sx={fieldSx} />
            <TextField fullWidth placeholder="Password" type="password" value={form.password} onChange={handleChange('password')} sx={fieldSx} />
            <TextField fullWidth placeholder="Confirm password" type="password" value={form.confirmPassword} onChange={handleChange('confirmPassword')} sx={fieldSx} />
            <Button sx={{ mt: 3, width: '100%' }} variant="contained" onClick={handleRegister} disabled={loading}>
              {loading ? <CircularProgress size={24} color="inherit" /> : 'Sign Up'}
            </Button>
            <Typography variant="body2" color="text.secondary">
              Már van fiókod?{' '}
              <span style={{ color: '#045bb1', cursor: 'pointer', fontWeight: 'bold' }} onClick={() => navigate('/login')}>Login</span>
            </Typography>
          </Stack>
        </Paper>
      </Stack>
    </Layout>
  );
};

export default SignUpPage;
