import React, { useState, useEffect } from 'react';
import Layout from '../../components/layout/Layout';
import { Stack, Paper, Typography, TextField, Button, Alert, CircularProgress } from '@mui/material';
import { theme } from '../../theme/theme';
import { useDispatch, useSelector } from 'react-redux';
import { login, clearError } from '../../store/authSlice';
import { AppDispatch, RootState } from '../../store';
import { useNavigate } from 'react-router-dom';

const LoginPage = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { loading, error, user } = useSelector((state: RootState) => state.auth);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => { if (user) navigate('/rent'); }, [user, navigate]);
  useEffect(() => { return () => { dispatch(clearError()); }; }, [dispatch]);

  const handleLogin = () => {
    dispatch(login({ username, password }));
  };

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
            <Typography variant="h4" sx={{ mb: 3 }}>Login</Typography>
            {error && <Alert severity="error" sx={{ width: '100%' }}>{error}</Alert>}
            <TextField placeholder="Username vagy email" value={username} onChange={(e) => setUsername(e.target.value)} sx={fieldSx} />
            <TextField placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleLogin()} sx={fieldSx} />
            <Button sx={{ mt: 3, width: '100%' }} variant="contained" onClick={handleLogin} disabled={loading}>
              {loading ? <CircularProgress size={24} color="inherit" /> : 'Login'}
            </Button>
            <Typography variant="body2" color="text.secondary">
              Nincs még fiókod?{' '}
              <span style={{ color: '#045bb1', cursor: 'pointer', fontWeight: 'bold' }} onClick={() => navigate('/sign-up')}>Sign Up</span>
            </Typography>
          </Stack>
        </Paper>
      </Stack>
    </Layout>
  );
};

export default LoginPage;
