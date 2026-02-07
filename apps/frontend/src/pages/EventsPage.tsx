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
} from '@mui/material';
import { Search, Event as EventIcon, LocationOn, CalendarToday } from '@mui/icons-material';

export function EventsPage() {
    const [searchQuery, setSearchQuery] = useState('');

    // Mock data
    const events = [
        {
            id: 1,
            title: 'Annual Alumni Reunion 2026',
            type: 'Reunion',
            date: '2026-03-15',
            time: '10:00 AM',
            location: 'College Campus',
            attendees: 85,
            maxAttendees: 100,
            description: 'Join us for our annual reunion with networking, food, and fun activities.',
        },
        {
            id: 2,
            title: 'Tech Talk: AI in Industry',
            type: 'Webinar',
            date: '2026-02-20',
            time: '6:00 PM',
            location: 'Virtual',
            attendees: 45,
            maxAttendees: null,
            description: 'Learn about the latest AI trends from industry experts.',
        },
        {
            id: 3,
            title: 'Career Development Workshop',
            type: 'Workshop',
            date: '2026-02-28',
            time: '2:00 PM',
            location: 'Auditorium',
            attendees: 30,
            maxAttendees: 50,
            description: 'Enhance your career skills with our interactive workshop.',
        },
    ];

    const getEventTypeColor = (type: string) => {
        const colors: Record<string, any> = {
            Reunion: 'primary',
            Webinar: 'secondary',
            Workshop: 'success',
            Networking: 'warning',
        };
        return colors[type] || 'default';
    };

    return (
        <Box>
            <Typography variant="h4" gutterBottom>
                Events
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
                Discover and register for upcoming alumni events
            </Typography>

            {/* Search */}
            <Card sx={{ mb: 4 }}>
                <CardContent>
                    <TextField
                        fullWidth
                        placeholder="Search events..."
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

            {/* Event Cards */}
            <Grid container spacing={3}>
                {events.map((event) => (
                    <Grid item xs={12} md={6} key={event.id}>
                        <Card sx={{ height: '100%' }}>
                            <CardContent>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 2 }}>
                                    <Typography variant="h6" gutterBottom>
                                        {event.title}
                                    </Typography>
                                    <Chip label={event.type} color={getEventTypeColor(event.type)} size="small" />
                                </Box>

                                <Typography variant="body2" color="text.secondary" paragraph>
                                    {event.description}
                                </Typography>

                                <Box sx={{ mb: 2 }}>
                                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                        <CalendarToday sx={{ fontSize: 18, mr: 1, color: 'text.secondary' }} />
                                        <Typography variant="body2">
                                            {new Date(event.date).toLocaleDateString()} at {event.time}
                                        </Typography>
                                    </Box>
                                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                        <LocationOn sx={{ fontSize: 18, mr: 1, color: 'text.secondary' }} />
                                        <Typography variant="body2">{event.location}</Typography>
                                    </Box>
                                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                        <EventIcon sx={{ fontSize: 18, mr: 1, color: 'text.secondary' }} />
                                        <Typography variant="body2">
                                            {event.attendees} {event.maxAttendees ? `/ ${event.maxAttendees}` : ''} registered
                                        </Typography>
                                    </Box>
                                </Box>

                                <Button variant="contained" fullWidth>
                                    Register Now
                                </Button>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>
        </Box>
    );
}
