import { Box, Container, Typography, Grid, IconButton } from '@mui/material';
import InstagramIcon from '@mui/icons-material/Instagram';
import FacebookIcon from '@mui/icons-material/Facebook';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import styles from './Footer.module.css';

function Footer() {
  return (
    <Box component="footer" className={styles.footer}>
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <Typography variant="h5" className={styles.title}>
              UrbanNest Interiors
            </Typography>
            <Typography className={styles.text}>
              Designing dream spaces with luxury, comfort and cinematic detail for modern families and premium homes.
            </Typography>
          </Grid>
          <Grid item xs={12} md={3}>
            <Typography variant="subtitle1" className={styles.sectionTitle}>
              Explore
            </Typography>
            <Typography component="div" className={styles.linkColumn}>
              <a href="/about">About</a>
              <a href="/services">Services</a>
              <a href="/projects">Projects</a>
              <a href="/contact">Contact</a>
            </Typography>
          </Grid>
          <Grid item xs={12} md={3}>
            <Typography variant="subtitle1" className={styles.sectionTitle}>
              Follow Us
            </Typography>
            <Box className={styles.socials}>
              <IconButton color="primary" size="large" href="#">
                <InstagramIcon />
              </IconButton>
              <IconButton color="primary" size="large" href="#">
                <FacebookIcon />
              </IconButton>
              <IconButton color="primary" size="large" href="#">
                <LinkedInIcon />
              </IconButton>
            </Box>
          </Grid>
        </Grid>
        <Box className={styles.bottomRow}>
          <Typography className={styles.copy}>© 2026 UrbanNest Interiors. All rights reserved.</Typography>
          <Typography className={styles.copy}>Crafted for premium homes and international brands.</Typography>
        </Box>
      </Container>
    </Box>
  );
}

export default Footer;
