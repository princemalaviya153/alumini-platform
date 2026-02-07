import { useSelector } from 'react-redux';
import { RootState } from '../store';
import {
    Box,
    Typography,
    Grid,
    Card,
    CardContent,
} from '@mui/material';
import { School, Work, Event, Favorite, TrendingUp } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

export function DashboardPage() {
    const { user } = useSelector((state: RootState) => state.auth);
    const navigate = useNavigate();

    const quickActions = [
        { icon: <School />, label: 'Browse Directory', path: '/directory', color: '#1976d2' },
        { icon: <Work />, label: 'Find Jobs', path: '/jobs', color: '#2e7d32' },
        { icon: <Event />, label: 'View Events', path: '/events', color: '#ed6c02' },
        { icon: <Favorite />, label: 'Make Donation', path: '/donate', color: '#d32f2f' },
    ];

    const stats = [
        { label: 'Profile Views', value: '24', icon: <TrendingUp /> },
        { label: 'Connections', value: '12', icon: <School /> },
        { label: 'Applications', value: '3', icon: <Work /> },
        { label: 'Events Attended', value: '5', icon: <Event /> },
    ];

    return (
        <Box>
            <Typography variant="h4" gutterBottom>
                Welcome back, {user?.email}!
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
                Here's what's happening in your alumni network
            </Typography>

            {/* Stats Grid */}
            <Grid container spacing={3} sx={{ mb: 4 }}>
                {stats.map((stat, index) => (
                    <Grid item xs={12} sm={6} md={3} key={index}>
                        <Card>
                            <CardContent>
                                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                    <Box sx={{ color: 'primary.main', mr: 1 }}>{stat.icon}</Box>
                                    <Typography variant="h4">{stat.value}</Typography>
                                </Box>
                                <Typography variant="body2" color="text.secondary">
                                    {stat.label}
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>

            {/* Quick Actions */}
            <Typography variant="h5" gutterBottom sx={{ mt: 4 }}>
                Quick Actions
            </Typography>
            <Grid container spacing={3}>
                {quickActions.map((action, index) => (
                    <Grid item xs={12} sm={6} md={3} key={index}>
                        <Card
                            sx={{
                                cursor: 'pointer',
                                transition: 'transform 0.2s',
                                '&:hover': { transform: 'translateY(-4px)' },
                            }}
                            onClick={() => navigate(action.path)}
                        >
                            <CardContent sx={{ textAlign: 'center', py: 4 }}>
                                <Box sx={{ color: action.color, fontSize: 48, mb: 2 }}>
                                    {action.icon}
                                </Box>
                                <Typography variant="h6">{action.label}</Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>

            {/* Recent Activity */}
            <Box sx={{ mt: 4 }}>
                <Typography variant="h5" gutterBottom>
                    Recent Activity
                </Typography>
                <Card>
                    <CardContent>
                        <Typography variant="body2" color="text.secondary">
                            No recent activity to display. Start by exploring the directory or applying to jobs!
                        </Typography>
                    </CardContent>
                </Card>
            </Box>
        </Box>
    );
}
