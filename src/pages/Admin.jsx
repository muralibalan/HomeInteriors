import { Box, Container, Grid, Typography, Paper, LinearProgress, Avatar, List, ListItem, ListItemText, ListItemAvatar } from '@mui/material';

function Admin() {
  return (
    <Box sx={{ pt: 12, pb: 10, background: '#090909' }}>
      <Container maxWidth="xl">
        <Typography variant="overline" sx={{ color: '#d4af37', letterSpacing: '0.24em' }}>Dashboard Mockup</Typography>
        <Typography variant="h2" sx={{ fontFamily: 'Playfair Display, serif', mt: 2, mb: 6 }}>UrbanNest Control Center</Typography>

        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 4, borderRadius: 4, background: '#111', border: '1px solid rgba(255,255,255,0.08)' }} elevation={0}>
              <Typography variant="subtitle2" sx={{ color: '#d4af37' }}>Revenue</Typography>
              <Typography variant="h4" sx={{ mt: 1 }}>₹12.6M</Typography>
              <Typography sx={{ color: '#b8aea3', mt: 1 }}>Monthly bookings and premium project revenue.</Typography>
            </Paper>
          </Grid>
          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 4, borderRadius: 4, background: '#111', border: '1px solid rgba(255,255,255,0.08)' }} elevation={0}>
              <Typography variant="subtitle2" sx={{ color: '#d4af37' }}>Leads</Typography>
              <Typography variant="h4" sx={{ mt: 1 }}>82</Typography>
              <Typography sx={{ color: '#b8aea3', mt: 1 }}>Active client inquiries in review.</Typography>
            </Paper>
          </Grid>
          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 4, borderRadius: 4, background: '#111', border: '1px solid rgba(255,255,255,0.08)' }} elevation={0}>
              <Typography variant="subtitle2" sx={{ color: '#d4af37' }}>Projects</Typography>
              <Typography variant="h4" sx={{ mt: 1 }}>24</Typography>
              <Typography sx={{ color: '#b8aea3', mt: 1 }}>Luxury interior projects currently in progress.</Typography>
            </Paper>
          </Grid>
        </Grid>

        <Grid container spacing={4} sx={{ mt: 4 }}>
          <Grid item xs={12} md={8}>
            <Paper sx={{ p: 4, borderRadius: 4, background: '#111', border: '1px solid rgba(255,255,255,0.08)' }} elevation={0}>
              <Typography variant="h5" sx={{ mb: 3 }}>Progress Analytics</Typography>
              <Typography sx={{ color: '#b8aea3' }}>Project completion and revenue streams for the premium design studio.</Typography>
              <Box sx={{ mt: 4 }}>
                <Typography sx={{ mb: 1 }}>Design Concepts</Typography>
                <LinearProgress variant="determinate" value={82} sx={{ height: 10, borderRadius: 5, background: '#191919', '& .MuiLinearProgress-bar': { backgroundColor: '#d4af37' } }} />
              </Box>
              <Box sx={{ mt: 4 }}>
                <Typography sx={{ mb: 1 }}>Client Approvals</Typography>
                <LinearProgress variant="determinate" value={70} sx={{ height: 10, borderRadius: 5, background: '#191919', '& .MuiLinearProgress-bar': { backgroundColor: '#d4af37' } }} />
              </Box>
            </Paper>
          </Grid>
          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 4, borderRadius: 4, background: '#111', border: '1px solid rgba(255,255,255,0.08)' }} elevation={0}>
              <Typography variant="h5" sx={{ mb: 3 }}>Recent Inquiries</Typography>
              <List>
                {['A. Mehta', 'L. Wong', 'T. Reed', 'R. Khanna'].map((name) => (
                  <ListItem key={name} sx={{ p: 0, mb: 2, background: '#0d0d0d', borderRadius: 3 }}>
                    <ListItemAvatar>
                      <Avatar sx={{ bgcolor: '#d4af37' }}>{name[0]}</Avatar>
                    </ListItemAvatar>
                    <ListItemText primary={name} secondary="Luxury interior inquiry" primaryTypographyProps={{ color: '#fff' }} secondaryTypographyProps={{ color: '#b8aea3' }} />
                  </ListItem>
                ))}
              </List>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

export default Admin;
