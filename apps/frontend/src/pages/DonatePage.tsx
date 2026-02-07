import { useState } from 'react';
import {
    Box,
    Typography,
    Card,
    CardContent,
    TextField,
    Button,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Alert,
    Grid,
    Paper,
} from '@mui/material';
import { Favorite, School, Build, Event } from '@mui/icons-material';

export function DonatePage() {
    const [amount, setAmount] = useState('');
    const [purpose, setPurpose] = useState('');
    const [message, setMessage] = useState('');
    const [success, setSuccess] = useState(false);

    const predefinedAmounts = [1000, 2500, 5000, 10000];

    const purposes = [
        { value: 'scholarship', label: 'Scholarship Fund', icon: <School /> },
        { value: 'infrastructure', label: 'Infrastructure Development', icon: <Build /> },
        { value: 'events', label: 'Alumni Events', icon: <Event /> },
        { value: 'general', label: 'General Fund', icon: <Favorite /> },
    ];

    const handleDonate = () => {
        // Mock donation - replace with actual payment integration
        setSuccess(true);
        setTimeout(() => {
            setSuccess(false);
            setAmount('');
            setPurpose('');
            setMessage('');
        }, 3000);
    };

    return (
        <Box>
            <Typography variant="h4" gutterBottom>
                Make a Donation
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
                Support your alma mater and help future generations
            </Typography>

            <Grid container spacing={4}>
                <Grid item xs={12} md={8}>
                    <Card>
                        <CardContent sx={{ p: 4 }}>
                            {success && (
                                <Alert severity="success" sx={{ mb: 3 }}>
                                    Thank you for your generous donation! A receipt has been sent to your email.
                                </Alert>
                            )}

                            <Typography variant="h6" gutterBottom>
                                Donation Amount
                            </Typography>
                            <Box sx={{ display: 'flex', gap: 2, mb: 3, flexWrap: 'wrap' }}>
                                {predefinedAmounts.map((amt) => (
                                    <Button
                                        key={amt}
                                        variant={amount === amt.toString() ? 'contained' : 'outlined'}
                                        onClick={() => setAmount(amt.toString())}
                                    >
                                        ₹{amt.toLocaleString()}
                                    </Button>
                                ))}
                            </Box>

                            <TextField
                                fullWidth
                                label="Custom Amount (₹)"
                                type="number"
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                                sx={{ mb: 3 }}
                            />

                            <FormControl fullWidth sx={{ mb: 3 }}>
                                <InputLabel>Purpose</InputLabel>
                                <Select
                                    value={purpose}
                                    label="Purpose"
                                    onChange={(e) => setPurpose(e.target.value)}
                                >
                                    {purposes.map((p) => (
                                        <MenuItem key={p.value} value={p.value}>
                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                                {p.icon}
                                                {p.label}
                                            </Box>
                                        </MenuItem>
                                    ))}
                                </Select>
                            </FormControl>

                            <TextField
                                fullWidth
                                label="Message (Optional)"
                                multiline
                                rows={3}
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                placeholder="Leave a message with your donation..."
                                sx={{ mb: 3 }}
                            />

                            <Button
                                fullWidth
                                variant="contained"
                                size="large"
                                onClick={handleDonate}
                                disabled={!amount || !purpose}
                            >
                                Proceed to Payment
                            </Button>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid item xs={12} md={4}>
                    <Paper sx={{ p: 3, mb: 3, bgcolor: 'primary.main', color: 'white' }}>
                        <Typography variant="h6" gutterBottom>
                            Impact of Your Donation
                        </Typography>
                        <Typography variant="body2">
                            Your contribution helps provide scholarships, improve infrastructure, and organize events that benefit current students and alumni.
                        </Typography>
                    </Paper>

                    <Card>
                        <CardContent>
                            <Typography variant="h6" gutterBottom>
                                Recent Donations
                            </Typography>
                            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                                <Box>
                                    <Typography variant="body2" fontWeight="bold">
                                        Anonymous
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        ₹10,000 • Scholarship Fund
                                    </Typography>
                                </Box>
                                <Box>
                                    <Typography variant="body2" fontWeight="bold">
                                        John Doe (2020)
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        ₹5,000 • Infrastructure
                                    </Typography>
                                </Box>
                                <Box>
                                    <Typography variant="body2" fontWeight="bold">
                                        Jane Smith (2019)
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        ₹2,500 • Events
                                    </Typography>
                                </Box>
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>
        </Box>
    );
}
