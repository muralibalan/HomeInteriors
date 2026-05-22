import { Box, Container, Grid, Typography, TextField, Button, Paper, IconButton } from '@mui/material';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';

function Contact() {
  return (
    <Box sx={{ pt: 12, pb: 10 }}>
      <Container maxWidth="xl">
        <Grid container spacing={6}>
          <Grid item xs={12} md={6}>
            <Box sx={{ mb: 4 }}>
              <Typography variant="overline" sx={{ color: '#d4af37', letterSpacing: '0.24em' }}>Contact</Typography>
              <Typography variant="h2" sx={{ fontFamily: 'Playfair Display, serif', mt: 2 }}>Book Your Luxury Consultation</Typography>
              <Typography sx={{ mt: 2, color: '#b8aea3' }}>Speak to our team and discover how we can design a premium interior for your home or office.</Typography>
            </Box>
            <Paper sx={{ p: 4, background: '#101010', borderRadius: 4, border: '1px solid rgba(255,255,255,0.08)' }} elevation={0}>
              <Typography variant="h6" sx={{ mb: 3 }}>Contact Details</Typography>
              <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', mb: 3 }}>
                <IconButton sx={{ background: '#090909' }}><PhoneIcon /></IconButton>
                <Box>
                  <Typography>Phone</Typography>
                  <Typography sx={{ color: '#b8aea3' }}>+91 99999 99999</Typography>
                </Box>
              </Box>
              <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', mb: 3 }}>
                <IconButton sx={{ background: '#090909' }}><EmailIcon /></IconButton>
                <Box>
                  <Typography>Email</Typography>
                  <Typography sx={{ color: '#b8aea3' }}>hello@urbannestinteriors.com</Typography>
                </Box>
              </Box>
              <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                <IconButton sx={{ background: '#090909' }}><LocationOnIcon /></IconButton>
                <Box>
                  <Typography>Head Office</Typography>
                  <Typography sx={{ color: '#b8aea3' }}>Mumbai, India</Typography>
                </Box>
              </Box>
            </Paper>
          </Grid>

          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 4, background: '#101010', borderRadius: 4, border: '1px solid rgba(255,255,255,0.08)' }} elevation={0}>
              <Typography variant="h6" sx={{ mb: 3 }}>Consultation Booking</Typography>
              <Box component="form" sx={{ display: 'grid', gap: 2 }}>
                <TextField label="Name" fullWidth sx={{ background: '#0d0d0d', borderRadius: 2 }} InputLabelProps={{ style: { color: '#aaa' } }} />
                <TextField label="Phone" fullWidth sx={{ background: '#0d0d0d', borderRadius: 2 }} />
                <TextField label="Email" fullWidth sx={{ background: '#0d0d0d', borderRadius: 2 }} />
                <TextField label="Location" fullWidth sx={{ background: '#0d0d0d', borderRadius: 2 }} />
                <TextField label="Budget" fullWidth sx={{ background: '#0d0d0d', borderRadius: 2 }} />
                <TextField label="Message" fullWidth multiline rows={4} sx={{ background: '#0d0d0d', borderRadius: 2 }} />
                <Button variant="contained" color="primary" size="large">Send Inquiry</Button>
              </Box>
            </Paper>
          </Grid>
        </Grid>

        <Box sx={{ mt: 10, borderRadius: 4, overflow: 'hidden', background: '#0b0b0b', p: 4 }}>
          <Typography variant="h4" sx={{ mb: 3, fontFamily: 'Playfair Display, serif' }}>Google Maps</Typography>
          <Box sx={{ width: '100%', height: 320, background: '#121212', borderRadius: 3, display: 'grid', placeItems: 'center', color: '#777' }}>
            Google Maps Placeholder
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

export default Contact;
