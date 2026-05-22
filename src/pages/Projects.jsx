import { useState } from 'react';
import { Box, Container, Grid, Typography, Card, CardMedia, CardContent, Chip, Dialog, DialogContent, Button } from '@mui/material';
import { motion } from 'framer-motion';
import { projects } from '../data/siteData.js';

const categories = ['All', 'Modern', 'Luxury', 'Minimal', 'Scandinavian', 'Traditional', 'Contemporary'];

function Projects() {
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);
  const filtered = filter === 'All' ? projects : projects.filter((item) => item.category === filter);

  return (
    <Box sx={{ pt: 12, pb: 10 }}>
      <Container maxWidth="xl">
        <Box sx={{ mb: 8 }}>
          <Typography variant="overline" sx={{ color: '#d4af37', letterSpacing: '0.24em' }}>Portfolio</Typography>
          <Typography variant="h2" sx={{ fontFamily: 'Playfair Display, serif', mt: 2 }}>A Curated Collection Of Premium Interiors</Typography>
        </Box>

        <Box sx={{ mb: 5, display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
          {categories.map((category) => (
            <Chip
              key={category}
              label={category}
              onClick={() => setFilter(category)}
              variant={filter === category ? 'filled' : 'outlined'}
              color="primary"
            />
          ))}
        </Box>

        <Grid container spacing={4}>
          {filtered.map((project) => (
            <Grid item xs={12} sm={6} md={4} key={project.title}>
              <Card
                sx={{
                  borderRadius: 4,
                  overflow: 'hidden',
                  cursor: 'pointer',
                  background: '#0f0f0f',
                  transition: 'transform 0.3s ease',
                  '&:hover': { transform: 'translateY(-14px)' },
                }}
                elevation={0}
                onClick={() => setSelected(project)}
              >
                <CardMedia component="img" height="260" image={project.image} alt={project.title} />
                <CardContent>
                  <Typography variant="subtitle2" sx={{ color: '#d4af37' }}>{project.category}</Typography>
                  <Typography variant="h6" sx={{ mt: 1 }}>{project.title}</Typography>
                  <Typography sx={{ color: '#b9ada1', mt: 1 }}>{project.location}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      <Dialog open={Boolean(selected)} onClose={() => setSelected(null)} maxWidth="md" fullWidth>
        {selected && (
          <DialogContent sx={{ p: 0, background: '#090909' }}>
            <Box sx={{ position: 'relative' }}>
              <img src={selected.image} alt={selected.title} style={{ width: '100%', objectFit: 'cover' }} />
              <Box sx={{ p: 4 }}>
                <Typography variant="h4" sx={{ mb: 2 }}>{selected.title}</Typography>
                <Typography sx={{ color: '#c0b6aa', mb: 3 }}>{selected.description}</Typography>
                <Typography sx={{ color: '#d4af37', mb: 2 }}>Category: {selected.category}</Typography>
                <Typography sx={{ mt: 2 }}>Explore the layered textures, luxurious finishes and expert planning that define this premium project.</Typography>
                <Button href="/contact" variant="contained" color="primary" sx={{ mt: 4 }}>Book A Consultation</Button>
              </Box>
            </Box>
          </DialogContent>
        )}
      </Dialog>
    </Box>
  );
}

export default Projects;
