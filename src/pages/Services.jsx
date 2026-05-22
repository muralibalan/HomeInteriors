import { useState, useEffect } from 'react';
import { Box, Container, Grid, Typography, Card, CardMedia, CardContent, Button } from '@mui/material';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { services } from '../data/siteData.js';

gsap.registerPlugin(ScrollTrigger);

const highlight = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

function Services() {
  useEffect(() => {
    gsap.utils.toArray('.serviceReveal').forEach((element) => {
      gsap.from(element, {
        opacity: 0,
        y: 40,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: element, start: 'top 90%' },
      });
    });
  }, []);

  return (
    <Box sx={{ pt: 12, pb: 10 }}>
      <Container maxWidth="xl">
        <motion.div initial="hidden" animate="visible" variants={highlight} className="serviceReveal">
          <Typography variant="overline" sx={{ color: '#d4af37', letterSpacing: '0.24em' }}>Our Services</Typography>
          <Typography variant="h2" sx={{ fontFamily: 'Playfair Display, serif', mt: 2 }}>Premium Interventions For Every Space</Typography>
          <Typography sx={{ mt: 2, color: '#b8aea3', maxWidth: 720 }}>From kitchens to bedrooms, offices and villa interiors, we deliver refined service experiences and premium design results for every space.</Typography>
        </motion.div>

        <Grid container spacing={4} sx={{ mt: 5 }}>
          {services.map((service, index) => (
            <Grid item xs={12} sm={6} md={4} key={service.title} className="serviceReveal">
              <Card
                sx={{
                  borderRadius: 4,
                  overflow: 'hidden',
                  background: '#0f0f0f',
                  transformStyle: 'preserve-3d',
                  transition: 'transform 0.4s ease, box-shadow 0.4s ease',
                  '&:hover': {
                    transform: 'translateY(-12px) rotateX(1deg)',
                    boxShadow: '0 30px 70px rgba(0,0,0,0.28)',
                  },
                }}
                elevation={0}
              >
                <CardMedia component="img" height="260" image={service.image} alt={service.title} />
                <CardContent>
                  <Typography variant="h6" gutterBottom>{service.title}</Typography>
                  <Typography sx={{ color: '#bfb3a7', mb: 3 }}>{service.description}</Typography>
                  <Button variant="outlined" color="primary">Explore</Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

export default Services;
