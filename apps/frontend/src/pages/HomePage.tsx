import { Box, Typography, Button, Container, Grid, Card, CardContent } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { School, Work, Event, Favorite } from '@mui/icons-material';

export function HomePage() {
    const navigate = useNavigate();

    const features = [
        {
            icon: <School sx={{ fontSize: 60, color: 'primary.main' }} />,
            title: 'Alumni Directory',
            description: 'Connect with fellow alumni from all batches and departments',
        },
        {
            icon: <Work sx={{ fontSize: 60, color: 'primary.main' }} />,
            title: 'Job Portal',
            description: 'Discover career opportunities and help fellow alumni',
        },
        {
            icon: <Event sx={{ fontSize: 60, color: 'primary.main' }} />,
            title: 'Events',
            description: 'Stay updated with reunions, webinars, and networking events',
        },
        {
            icon: <Favorite sx={{ fontSize: 60, color: 'primary.main' }} />,
            title: 'Give Back',
            description: 'Support scholarships and infrastructure development',
        },
    ];

    return (
        <Box>
            {/* Hero Section */}
            <Box
                sx={{
                    background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)',
                    color: 'white',
                    py: 8,
                    mb: 6,
                    borderRadius: 2,
                }}
            >
                <Container maxWidth="md">
                    <Typography variant="h2" component="h1" gutterBottom align="center">
                        Welcome to GEC Alumni Platform
                    </Typography>
                    <Typography variant="h5" align="center" sx={{ mb: 4 }}>
                        Connecting alumni, fostering growth, and building a stronger community
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
                        <Button variant="contained" size="large" color="secondary" onClick={() => navigate('/register')}>
                            Join Now
                        </Button>
                        <Button variant="outlined" size="large" sx={{ color: 'white', borderColor: 'white' }} onClick={() => navigate('/login')}>
                            Sign In
                        </Button>
                    </Box>
                </Container>
            </Box>

            {/* Features Section */}
            <Container maxWidth="lg">
                <Typography variant="h3" align="center" gutterBottom sx={{ mb: 4 }}>
                    What We Offer
                </Typography>
                <Grid container spacing={4}>
                    {features.map((feature, index) => (
                        <Grid item xs={12} sm={6} md={3} key={index}>
                            <Card sx={{ height: '100%', textAlign: 'center', p: 2 }}>
                                <CardContent>
                                    <Box sx={{ mb: 2 }}>{feature.icon}</Box>
                                    <Typography variant="h6" gutterBottom>
                                        {feature.title}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        {feature.description}
                                    </Typography>
                                </CardContent>
                            </Card>
                        </Grid>
                    ))}
                </Grid>

                {/* Stats Section */}
                <Box sx={{ mt: 8, mb: 4, textAlign: 'center' }}>
                    <Typography variant="h4" gutterBottom>
                        Join Our Growing Community
                    </Typography>
                    <Grid container spacing={4} sx={{ mt: 2 }}>
                        <Grid item xs={12} md={4}>
                            <Typography variant="h3" color="primary">500+</Typography>
                            <Typography variant="h6">Alumni Members</Typography>
                        </Grid>
                        <Grid item xs={12} md={4}>
                            <Typography variant="h3" color="primary">50+</Typography>
                            <Typography variant="h6">Job Opportunities</Typography>
                        </Grid>
                        <Grid item xs={12} md={4}>
                            <Typography variant="h3" color="primary">₹10L+</Typography>
                            <Typography variant="h6">Donations Raised</Typography>
                        </Grid>
                    </Grid>
                </Box>
            </Container>
        </Box>
    );
}
