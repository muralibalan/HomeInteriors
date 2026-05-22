import { Box, Container, Grid, Typography, Card, CardMedia, CardContent, TextField, Chip } from '@mui/material';
import { useState } from 'react';
import { blogPosts } from '../data/siteData.js';

const categories = ['All', 'Design Trends', 'Kitchen', 'Bedroom', 'Small Space', 'Luxury Home'];

function Blog() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const filtered = blogPosts.filter((post) => {
    const matchCategory = category === 'All' || post.category === category;
    const matchQuery = post.title.toLowerCase().includes(query.toLowerCase()) || post.excerpt.toLowerCase().includes(query.toLowerCase());
    return matchCategory && matchQuery;
  });

  return (
    <Box sx={{ pt: 12, pb: 10 }}>
      <Container maxWidth="xl">
        <Box sx={{ mb: 6, maxWidth: 720 }}>
          <Typography variant="overline" sx={{ color: '#d4af37', letterSpacing: '0.24em' }}>Blog</Typography>
          <Typography variant="h2" sx={{ fontFamily: 'Playfair Display, serif', mt: 2 }}>Inspiration For Premium Living</Typography>
          <Typography sx={{ mt: 2, color: '#b8aea3' }}>Explore our latest insights, design ideas, and luxury home inspiration articles.</Typography>
        </Box>

        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mb: 4 }}>
          <TextField
            placeholder="Search interior trends"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            sx={{ background: '#101010', borderRadius: 2, width: { xs: '100%', md: 320 } }}
          />
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
            {categories.map((item) => (
              <Chip
                key={item}
                label={item}
                onClick={() => setCategory(item)}
                color={category === item ? 'primary' : 'default'}
              />
            ))}
          </Box>
        </Box>

        <Grid container spacing={4}>
          {filtered.map((post) => (
            <Grid item xs={12} md={6} key={post.title}>
              <Card sx={{ borderRadius: 4, overflow: 'hidden', background: '#111' }} elevation={0}>
                <CardMedia component="img" height="320" image={post.image} alt={post.title} />
                <CardContent>
                  <Typography variant="subtitle2" sx={{ color: '#d4af37' }}>{post.category}</Typography>
                  <Typography variant="h5" sx={{ mt: 2 }}>{post.title}</Typography>
                  <Typography sx={{ mt: 1, color: '#b8aea3' }}>{post.excerpt}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

export default Blog;
