import { Box, Container, Grid, Typography, Card, CardContent, Button, List, ListItem, ListItemText } from '@mui/material';
import { pricing } from '../data/siteData.js';

function Pricing() {
  return (
    <Box sx={{ pt: 12, pb: 10 }}>
      <Container maxWidth="xl">
        <Box sx={{ mb: 8, maxWidth: 720 }}>
          <Typography variant="overline" sx={{ color: '#d4af37', letterSpacing: '0.24em' }}>Pricing</Typography>
          <Typography variant="h2" sx={{ fontFamily: 'Playfair Display, serif', mt: 2 }}>Luxury Packages For Every Interior Vision</Typography>
          <Typography sx={{ mt: 2, color: '#b8aea3' }}>Choose a premium package tailored for modern homes, executive offices or full villa designs.</Typography>
        </Box>

        <Grid container spacing={4}>
          {pricing.map((pack) => (
            <Grid item xs={12} md={4} key={pack.tier}>
              <Card sx={{ borderRadius: 4, overflow: 'hidden', background: '#111', border: '1px solid rgba(255,255,255,0.08)' }} elevation={0}>
                <CardContent sx={{ p: 4 }}>
                  <Typography variant="h6" sx={{ color: '#d4af37' }}>{pack.tier}</Typography>
                  <Typography variant="h3" sx={{ mt: 2 }}>{pack.price}</Typography>
                  <Typography sx={{ mt: 2, color: '#b8aea3' }}>{pack.description}</Typography>
                  <List sx={{ mt: 3, mb: 4 }}>
                    {pack.features.map((feature) => (
                      <ListItem key={feature} sx={{ px: 0, py: 1 }}>
                        <ListItemText primary={feature} sx={{ '& .MuiListItemText-primary': { color: '#f8f4ef' } }} />
                      </ListItem>
                    ))}
                  </List>
                  <Button variant="contained" color="primary" fullWidth>Book Now</Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

export default Pricing;
