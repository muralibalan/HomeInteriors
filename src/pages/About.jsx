import { useEffect } from 'react';
import { Box, Container, Grid, Typography, Card, CardMedia, CardContent } from '@mui/material';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { team, trustBadges } from '../data/siteData.js';

gsap.registerPlugin(ScrollTrigger);

function About() {
  useEffect(() => {
    gsap.utils.toArray('.aboutReveal').forEach((element) => {
      gsap.from(element, {
        opacity: 0,
        y: 50,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: element,
          start: 'top 90%',
        },
      });
    });
  }, []);

  return (
    <Box sx={{ pt: 12, pb: 10 }}>
      <Container maxWidth="xl">
        <Box className="aboutReveal" sx={{ mb: 8, maxWidth: 820 }}>
          <Typography variant="overline" sx={{ color: '#d4af37', letterSpacing: '0.24em' }}>About UrbanNest</Typography>
          <Typography variant="h2" sx={{ fontFamily: 'Playfair Display, serif', mt: 2 }}>Luxury Interiors Crafted For Exceptional Living</Typography>
          <Typography sx={{ mt: 3, color: '#c2b9aa', fontSize: '1.05rem' }}>
            UrbanNest Interiors specialises in high-end residential and commercial interiors with cinematic depth, luxurious materials and thoughtful spatial rhythm.
          </Typography>
        </Box>

        <Grid container spacing={4} className="aboutReveal">
          <Grid item xs={12} md={6}>
            <Card sx={{ borderRadius: 4, overflow: 'hidden', background: '#121212' }} elevation={0}>
              <CardMedia
                component="img"
                height="420"
                image="https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1000&q=80"
                alt="Company story"
              />
            </Card>
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography variant="h4" sx={{ mb: 2 }}>Our Story</Typography>
            <Typography sx={{ color: '#bfb3a5', mb: 3 }}>
              We believe premium interiors should feel personal, elevated and effortless. Every project blends design intelligence with high-quality craftsmanship for immersive living.
            </Typography>
            <Typography sx={{ color: '#bfb3a5' }}>
              Founded by design visionaries, UrbanNest delivers full-spectrum luxury services—from bespoke kitchens and serene bedrooms to executive offices and villa sanctuaries.
            </Typography>
          </Grid>
        </Grid>

        <Box sx={{ mt: 14 }} className="aboutReveal">
          <Typography variant="h3" sx={{ mb: 3, fontFamily: 'Playfair Display, serif' }}>Founder Message</Typography>
          <Grid container spacing={4}>
            <Grid item xs={12} md={4}>
              <Card sx={{ borderRadius: 4, p: 4, background: 'rgba(255,255,255,0.04)' }} elevation={0}>
                <Typography variant="h6" sx={{ mb: 2 }}>A Vision For Luxury</Typography>
                <Typography sx={{ color: '#c5b9aa' }}>Our approach is to design elegant spaces that feel warm, bespoke and truly world-class.</Typography>
              </Card>
            </Grid>
            <Grid item xs={12} md={4}>
              <Card sx={{ borderRadius: 4, p: 4, background: 'rgba(255,255,255,0.04)' }} elevation={0}>
                <Typography variant="h6" sx={{ mb: 2 }}>Every Detail Matters</Typography>
                <Typography sx={{ color: '#c5b9aa' }}>From lighting to texture, each element is curated to enrich daily living with a premium atmosphere.</Typography>
              </Card>
            </Grid>
            <Grid item xs={12} md={4}>
              <Card sx={{ borderRadius: 4, p: 4, background: 'rgba(255,255,255,0.04)' }} elevation={0}>
                <Typography variant="h6" sx={{ mb: 2 }}>Design With Heart</Typography>
                <Typography sx={{ color: '#c5b9aa' }}>Our spaces are built for comfort, functionality and luxurious visual poetry.</Typography>
              </Card>
            </Grid>
          </Grid>
        </Box>

        <Box sx={{ mt: 14 }} className="aboutReveal">
          <Typography variant="h3" sx={{ mb: 3, fontFamily: 'Playfair Display, serif' }}>Meet The Team</Typography>
          <Grid container spacing={3}>
            {team.map((member) => (
              <Grid item xs={12} md={3} key={member.name}>
                <Card sx={{ borderRadius: 4, overflow: 'hidden', background: '#111' }} elevation={0}>
                  <CardMedia component="img" height="320" image={member.image} alt={member.name} />
                  <CardContent sx={{ p: 3 }}>
                    <Typography variant="h6">{member.name}</Typography>
                    <Typography sx={{ color: '#b5a896' }}>{member.role}</Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>

        <Box sx={{ mt: 14, background: 'rgba(255,255,255,0.04)', borderRadius: 4, p: 5 }} className="aboutReveal">
          <Typography variant="h3" sx={{ mb: 3, fontFamily: 'Playfair Display, serif' }}>Trusted By Premium Clients</Typography>
          <Grid container spacing={2}>
            {trustBadges.map((badge) => (
              <Grid item xs={12} md={3} key={badge}>
                <Box sx={{ p: 4, borderRadius: 3, border: '1px solid rgba(255,255,255,0.08)', background: '#0f0f0f' }}>
                  <Typography sx={{ color: '#d4af37', mb: 1 }}>{badge}</Typography>
                  <Typography sx={{ color: '#c2b9aa' }}>Our clients value refined service, premium finishes and exceptional execution.</Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>
    </Box>
  );
}

export default About;
