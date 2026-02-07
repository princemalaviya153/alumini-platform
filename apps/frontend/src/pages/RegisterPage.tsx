import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
    Box,
    Card,
    CardContent,
    TextField,
    Button,
    Typography,
    Alert,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Stepper,
    Step,
    StepLabel,
} from '@mui/material';
import { useForm } from 'react-hook-form';
import { authService } from '../services/authService';

interface RegisterForm {
    email: string;
    password: string;
    confirmPassword: string;
    role: 'ALUMNI' | 'EMPLOYER';
    fullName: string;
    batchYear?: string;
    department?: string;
    companyName?: string;
}

export function RegisterPage() {
    const navigate = useNavigate();
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [activeStep, setActiveStep] = useState(0);
    const { register, handleSubmit, watch, formState: { errors } } = useForm<RegisterForm>();

    const role = watch('role');
    const steps = ['Account Details', 'Profile Information', 'Complete'];

    const onSubmit = async (data: RegisterForm) => {
        if (data.password !== data.confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        setLoading(true);
        setError('');
        try {
            await authService.register(data);
            setActiveStep(2);
            setTimeout(() => navigate('/login'), 2000);
        } catch (err: any) {
            setError(err.response?.data?.error?.message || 'Registration failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
            <Card sx={{ maxWidth: 600, width: '100%' }}>
                <CardContent sx={{ p: 4 }}>
                    <Typography variant="h4" component="h1" gutterBottom align="center">
                        Create Account
                    </Typography>

                    <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
                        {steps.map((label) => (
                            <Step key={label}>
                                <StepLabel>{label}</StepLabel>
                            </Step>
                        ))}
                    </Stepper>

                    {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

                    {activeStep === 2 ? (
                        <Alert severity="success">
                            Registration successful! Redirecting to login...
                        </Alert>
                    ) : (
                        <form onSubmit={handleSubmit(onSubmit)}>
                            {activeStep === 0 && (
                                <>
                                    <TextField
                                        fullWidth
                                        label="Email"
                                        type="email"
                                        margin="normal"
                                        {...register('email', { required: 'Email is required' })}
                                        error={!!errors.email}
                                        helperText={errors.email?.message}
                                    />
                                    <TextField
                                        fullWidth
                                        label="Password"
                                        type="password"
                                        margin="normal"
                                        {...register('password', {
                                            required: 'Password is required',
                                            minLength: { value: 8, message: 'Password must be at least 8 characters' },
                                        })}
                                        error={!!errors.password}
                                        helperText={errors.password?.message}
                                    />
                                    <TextField
                                        fullWidth
                                        label="Confirm Password"
                                        type="password"
                                        margin="normal"
                                        {...register('confirmPassword', { required: 'Please confirm password' })}
                                        error={!!errors.confirmPassword}
                                        helperText={errors.confirmPassword?.message}
                                    />
                                    <FormControl fullWidth margin="normal">
                                        <InputLabel>I am a</InputLabel>
                                        <Select
                                            label="I am a"
                                            defaultValue=""
                                            {...register('role', { required: 'Please select a role' })}
                                            error={!!errors.role}
                                        >
                                            <MenuItem value="ALUMNI">Alumni</MenuItem>
                                            <MenuItem value="EMPLOYER">Employer</MenuItem>
                                        </Select>
                                    </FormControl>
                                    <Button
                                        fullWidth
                                        variant="contained"
                                        size="large"
                                        onClick={() => setActiveStep(1)}
                                        sx={{ mt: 3 }}
                                    >
                                        Next
                                    </Button>
                                </>
                            )}

                            {activeStep === 1 && (
                                <>
                                    <TextField
                                        fullWidth
                                        label="Full Name"
                                        margin="normal"
                                        {...register('fullName', { required: 'Full name is required' })}
                                        error={!!errors.fullName}
                                        helperText={errors.fullName?.message}
                                    />

                                    {role === 'ALUMNI' && (
                                        <>
                                            <TextField
                                                fullWidth
                                                label="Batch Year"
                                                margin="normal"
                                                placeholder="e.g., 2020"
                                                {...register('batchYear')}
                                            />
                                            <TextField
                                                fullWidth
                                                label="Department"
                                                margin="normal"
                                                placeholder="e.g., Computer Science"
                                                {...register('department')}
                                            />
                                        </>
                                    )}

                                    {role === 'EMPLOYER' && (
                                        <TextField
                                            fullWidth
                                            label="Company Name"
                                            margin="normal"
                                            {...register('companyName')}
                                        />
                                    )}

                                    <Box sx={{ display: 'flex', gap: 2, mt: 3 }}>
                                        <Button
                                            fullWidth
                                            variant="outlined"
                                            onClick={() => setActiveStep(0)}
                                        >
                                            Back
                                        </Button>
                                        <Button
                                            fullWidth
                                            variant="contained"
                                            size="large"
                                            type="submit"
                                            disabled={loading}
                                        >
                                            {loading ? 'Creating Account...' : 'Register'}
                                        </Button>
                                    </Box>
                                </>
                            )}
                        </form>
                    )}

                    {activeStep < 2 && (
                        <Box sx={{ textAlign: 'center', mt: 2 }}>
                            <Typography variant="body2">
                                Already have an account?{' '}
                                <Link to="/login" style={{ color: '#1976d2', textDecoration: 'none' }}>
                                    Sign in here
                                </Link>
                            </Typography>
                        </Box>
                    )}
                </CardContent>
            </Card>
        </Box>
    );
}
