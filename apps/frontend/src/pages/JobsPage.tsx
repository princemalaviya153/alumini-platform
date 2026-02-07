import { useState } from 'react';
import {
    Box,
    Typography,
    Grid,
    Card,
    CardContent,
    Button,
    Chip,
    TextField,
    InputAdornment,
    Tabs,
    Tab,
} from '@mui/material';
import { Search, LocationOn, AttachMoney } from '@mui/icons-material';

export function JobsPage() {
    const [activeTab, setActiveTab] = useState(0);
    const [searchQuery, setSearchQuery] = useState('');

    // Mock data
    const jobs = [
        {
            id: 1,
            title: 'Senior Software Engineer',
            company: 'Google',
            location: 'Bangalore',
            type: 'Full-time',
            salary: '20-30 LPA',
            skills: ['React', 'Node.js', 'AWS'],
            postedDate: '2 days ago',
        },
        {
            id: 2,
            title: 'Product Manager',
            company: 'Microsoft',
            location: 'Hyderabad',
            type: 'Full-time',
            salary: '25-35 LPA',
            skills: ['Product Strategy', 'Agile', 'Analytics'],
            postedDate: '1 week ago',
        },
        {
            id: 3,
            title: 'Data Scientist',
            company: 'Amazon',
            location: 'Mumbai',
            type: 'Full-time',
            salary: '18-25 LPA',
            skills: ['Python', 'Machine Learning', 'SQL'],
            postedDate: '3 days ago',
        },
    ];

    return (
        <Box>
            <Typography variant="h4" gutterBottom>
                Job Portal
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
                Discover {jobs.length}+ career opportunities
            </Typography>

            <Tabs value={activeTab} onChange={(_, v) => setActiveTab(v)} sx={{ mb: 3 }}>
                <Tab label="Browse Jobs" />
                <Tab label="My Applications" />
            </Tabs>

            {activeTab === 0 && (
                <>
                    {/* Search */}
                    <Card sx={{ mb: 4 }}>
                        <CardContent>
                            <TextField
                                fullWidth
                                placeholder="Search jobs by title, company, or skills..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <Search />
                                        </InputAdornment>
                                    ),
                                }}
                            />
                        </CardContent>
                    </Card>

                    {/* Job Listings */}
                    <Grid container spacing={3}>
                        {jobs.map((job) => (
                            <Grid item xs={12} key={job.id}>
                                <Card>
                                    <CardContent>
                                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 2 }}>
                                            <Box>
                                                <Typography variant="h6" gutterBottom>
                                                    {job.title}
                                                </Typography>
                                                <Typography variant="body1" color="text.secondary" gutterBottom>
                                                    {job.company}
                                                </Typography>
                                            </Box>
                                            <Chip label={job.type} color="primary" size="small" />
                                        </Box>

                                        <Box sx={{ display: 'flex', gap: 3, mb: 2 }}>
                                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                                <LocationOn sx={{ fontSize: 18, mr: 0.5, color: 'text.secondary' }} />
                                                <Typography variant="body2">{job.location}</Typography>
                                            </Box>
                                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                                <AttachMoney sx={{ fontSize: 18, mr: 0.5, color: 'text.secondary' }} />
                                                <Typography variant="body2">{job.salary}</Typography>
                                            </Box>
                                            <Typography variant="body2" color="text.secondary">
                                                Posted {job.postedDate}
                                            </Typography>
                                        </Box>

                                        <Box sx={{ mb: 2 }}>
                                            {job.skills.map((skill) => (
                                                <Chip key={skill} label={skill} size="small" variant="outlined" sx={{ mr: 0.5, mb: 0.5 }} />
                                            ))}
                                        </Box>

                                        <Box sx={{ display: 'flex', gap: 2 }}>
                                            <Button variant="contained">Apply Now</Button>
                                            <Button variant="outlined">View Details</Button>
                                        </Box>
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                </>
            )}

            {activeTab === 1 && (
                <Card>
                    <CardContent>
                        <Typography variant="body1" color="text.secondary" align="center" sx={{ py: 4 }}>
                            You haven't applied to any jobs yet. Start exploring opportunities!
                        </Typography>
                    </CardContent>
                </Card>
            )}
        </Box>
    );
}
