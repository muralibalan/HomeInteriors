import {
  Box,
  Container,
  Grid,
  Typography,
  Card,
  CardMedia,
} from '@mui/material';

import { Swiper, SwiperSlide } from 'swiper/react';

// ✅ IMPORTANT FIX
import { Autoplay } from 'swiper/modules';

import { galleryImages } from '../data/siteData.js';

import 'swiper/css';

function Gallery() {
  return (
    <Box
      sx={{
        pt: 12,
        pb: 10,
        background: '#0f0f0f',
        minHeight: '100vh',
      }}
    >
      <Container maxWidth="xl">

        {/* HEADER */}

        <Box
          sx={{
            mb: 8,
            maxWidth: 720,
          }}
        >
          <Typography
            variant="overline"
            sx={{
              color: '#d4af37',
              letterSpacing: '0.24em',
              fontWeight: 600,
            }}
          >
            Gallery
          </Typography>

          <Typography
            variant="h2"
            sx={{
              fontFamily: 'Playfair Display, serif',
              mt: 2,
              color: '#ffffff',
              fontWeight: 700,
            }}
          >
            A Refined Collection Of Interior Imagery
          </Typography>

          <Typography
            sx={{
              mt: 2,
              color: '#b8aea3',
              lineHeight: 1.8,
              fontSize: '1.05rem',
            }}
          >
            Explore our visual gallery of modern living rooms,
            kitchens, bedrooms and luxury interior details.
          </Typography>
        </Box>

        {/* HERO SLIDER */}

        <Swiper
          modules={[Autoplay]}
          slidesPerView={1}
          autoplay={{
            delay: 3400,
            disableOnInteraction: false,
          }}
          loop
          style={{
            borderRadius: '32px',
            overflow: 'hidden',
            marginBottom: '50px',
          }}
        >
          {galleryImages.map((image, index) => (
            <SwiperSlide key={index}>
              <Box
                component="img"
                src={image}
                alt="Gallery"
                sx={{
                  width: '100%',
                  height: {
                    xs: 350,
                    md: 560,
                  },
                  objectFit: 'cover',
                }}
              />
            </SwiperSlide>
          ))}
        </Swiper>

        {/* GRID GALLERY */}

        <Grid container spacing={3}>
          {galleryImages.map((src, index) => (
            <Grid
              item
              xs={12}
              sm={6}
              md={4}
              key={index}
            >
              <Card
                elevation={0}
                sx={{
                  borderRadius: '24px',
                  overflow: 'hidden',
                  background: '#151515',
                  transition: 'all 0.4s ease',
                  cursor: 'pointer',

                  '&:hover': {
                    transform: 'translateY(-8px) scale(1.02)',
                    boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
                  },
                }}
              >
                <CardMedia
                  component="img"
                  image={src}
                  alt="Interior"
                  sx={{
                    height: 360,
                    objectFit: 'cover',
                    transition: 'transform 0.5s ease',

                    '&:hover': {
                      transform: 'scale(1.08)',
                    },
                  }}
                />
              </Card>
            </Grid>
          ))}
        </Grid>

      </Container>
    </Box>
  );
}

export default Gallery;