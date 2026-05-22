import { Box, Container, Grid, Typography, Paper, Rating } from '@mui/material';
import { testimonials } from '../data/siteData.js';

function Testimonials() {
  return (
    <Box sx={{ pt: 12, pb: 10 }}>
      <Container maxWidth="xl">
        <Box sx={{ mb: 8, maxWidth: 720 }}>
          <Typography variant="overline" sx={{ color: '#d4af37', letterSpacing: '0.24em' }}>Client Reviews</Typography>
          <Typography variant="h2" sx={{ fontFamily: 'Playfair Display, serif', mt: 2 }}>Excellence Confirmed By Premium Clients</Typography>
          <Typography sx={{ mt: 2, color: '#b8aea3' }}>Read the stories behind our most luxurious residential and office interior journeys.</Typography>
        </Box>

        <Grid container spacing={4}>
          {testimonials.map((item) => (
            <Grid item xs={12} md={6} key={item.name}>
              <Paper sx={{ p: 4, borderRadius: 4, border: '1px solid rgba(255,255,255,0.08)', background: '#0d0d0d' }} elevation={0}>
                <Rating value={item.rating} readOnly size="small" sx={{ color: '#d4af37' }} />
                <Typography variant="h5" sx={{ mt: 3, mb: 2 }}>{item.review}</Typography>
                <Typography sx={{ color: '#d1c7ba', mb: 1 }}>{item.name}</Typography>
                <Typography sx={{ color: '#b5a896' }}>{item.title}</Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

export default Testimonials;
