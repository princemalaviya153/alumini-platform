import { useState } from 'react';
import {
    Box,
    Typography,
    Grid,
    Card,
    CardContent,
    TextField,
    Button,
    Chip,
    Avatar,
    InputAdornment,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
} from '@mui/material';
import { Search, LocationOn, Business, School } from '@mui/icons-material';

export function AlumniDirectoryPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [batchFilter, setBatchFilter] = useState('');
    const [departmentFilter, setDepartmentFilter] = useState('');

    // Mock data - replace with API call
    const alumni = [
        {
            id: 1,
            name: 'John Doe',
            batch: '2020',
            department: 'Computer Science',
            company: 'Google',
            position: 'Software Engineer',
            location: 'Bangalore',
            skills: ['React', 'Node.js', 'Python'],
        },
        {
            id: 2,
            name: 'Jane Smith',
            batch: '2019',
            department: 'Electrical',
            company: 'Microsoft',
            position: 'Senior Engineer',
            location: 'Hyderabad',
            skills: ['C++', 'Azure', 'IoT'],
        },
        {
            id: 3,
            name: 'Mike Johnson',
            batch: '2018',
            department: 'Mechanical',
            company: 'Tesla',
            position: 'Design Engineer',
            location: 'Pune',
            skills: ['CAD', 'Simulation', 'Manufacturing'],
        },
    ];

    return (
        <Box>
            <Typography variant="h4" gutterBottom>
                Alumni Directory
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
                Connect with {alumni.length}+ alumni from all batches
            </Typography>

            {/* Search and Filters */}
            <Card sx={{ mb: 4 }}>
                <CardContent>
                    <Grid container spacing={2}>
                        <Grid item xs={12} md={6}>
                            <TextField
                                fullWidth
                                placeholder="Search by name, company, or skills..."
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
                        </Grid>
                        <Grid item xs={12} sm={6} md={3}>
                            <FormControl fullWidth>
                                <InputLabel>Batch Year</InputLabel>
                                <Select
                                    value={batchFilter}
                                    label="Batch Year"
                                    onChange={(e) => setBatchFilter(e.target.value)}
                                >
                                    <MenuItem value="">All Batches</MenuItem>
                                    <MenuItem value="2020">2020</MenuItem>
                                    <MenuItem value="2019">2019</MenuItem>
                                    <MenuItem value="2018">2018</MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid item xs={12} sm={6} md={3}>
                            <FormControl fullWidth>
                                <InputLabel>Department</InputLabel>
                                <Select
                                    value={departmentFilter}
                                    label="Department"
                                    onChange={(e) => setDepartmentFilter(e.target.value)}
                                >
                                    <MenuItem value="">All Departments</MenuItem>
                                    <MenuItem value="Computer Science">Computer Science</MenuItem>
                                    <MenuItem value="Electrical">Electrical</MenuItem>
                                    <MenuItem value="Mechanical">Mechanical</MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>
                    </Grid>
                </CardContent>
            </Card>

            {/* Alumni Cards */}
            <Grid container spacing={3}>
                {alumni.map((person) => (
                    <Grid item xs={12} md={6} lg={4} key={person.id}>
                        <Card sx={{ height: '100%' }}>
                            <CardContent>
                                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                                    <Avatar sx={{ width: 60, height: 60, mr: 2, bgcolor: 'primary.main' }}>
                                        {person.name.charAt(0)}
                                    </Avatar>
                                    <Box>
                                        <Typography variant="h6">{person.name}</Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            {person.position}
                                        </Typography>
                                    </Box>
                                </Box>

                                <Box sx={{ mb: 2 }}>
                                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                        <Business sx={{ fontSize: 18, mr: 1, color: 'text.secondary' }} />
                                        <Typography variant="body2">{person.company}</Typography>
                                    </Box>
                                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                        <School sx={{ fontSize: 18, mr: 1, color: 'text.secondary' }} />
                                        <Typography variant="body2">
                                            {person.department} • {person.batch}
                                        </Typography>
                                    </Box>
                                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                        <LocationOn sx={{ fontSize: 18, mr: 1, color: 'text.secondary' }} />
                                        <Typography variant="body2">{person.location}</Typography>
                                    </Box>
                                </Box>

                                <Box sx={{ mb: 2 }}>
                                    {person.skills.map((skill) => (
                                        <Chip key={skill} label={skill} size="small" sx={{ mr: 0.5, mb: 0.5 }} />
                                    ))}
                                </Box>

                                <Button variant="outlined" fullWidth>
                                    View Profile
                                </Button>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>
        </Box>
    );
}
