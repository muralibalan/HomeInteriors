import { useEffect, useRef } from 'react';
import {
  Box,
  Container,
  Grid,
  Button,
  Typography,
  Paper,
  Card,
  CardMedia,
  CardContent,
} from '@mui/material';

import { motion } from 'framer-motion';

import { Swiper, SwiperSlide } from 'swiper/react';

// ✅ IMPORTANT FIX
import { Autoplay, Pagination } from 'swiper/modules';

import CountUp from 'react-countup';

import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

import FAQAccordion from '../components/FAQAccordion.jsx';

import {
  services,
  statistics,
  projects,
  testimonials,
  faq,
  galleryImages,
  processSteps,
} from '../data/siteData.js';

import styles from './Home.module.css';

import 'swiper/css';
import 'swiper/css/pagination';

gsap.registerPlugin(ScrollTrigger);

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

function Home() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const elements = sectionRef.current?.querySelectorAll('.reveal');

    elements?.forEach((element) => {
      gsap.from(element, {
        opacity: 0,
        y: 40,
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
    <Box className={styles.homeWrap} ref={sectionRef}>
      {/* HERO SECTION */}

      <Box className={styles.heroSection}>
        <Box className={styles.heroOverlay} />

        <Container maxWidth="xl" className={styles.heroContent}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <Typography variant="overline" className={styles.heroBadge}>
              Luxury Interiors Studio
            </Typography>

            <Typography variant="h1" className={styles.heroTitle}>
              Transform Your House Into A Luxury Dream Home
            </Typography>

            <Typography className={styles.heroText}>
              We design cinematic interiors with rich textures,
              premium finishes and soulful spaces tailored to your lifestyle.
            </Typography>

            <Box className={styles.heroButtons}>
              <Button
                href="/contact"
                variant="contained"
                color="primary"
                className={styles.heroBtn}
              >
                Book Free Consultation
              </Button>

              <Button
                href="/projects"
                variant="outlined"
                color="secondary"
                className={styles.heroBtn}
              >
                Explore Designs
              </Button>
            </Box>
          </motion.div>

          <Box className={styles.heroCards}>
            <Paper className={`${styles.glassCard} reveal`} elevation={0}>
              <Typography variant="subtitle2">
                Featured Project
              </Typography>

              <Typography variant="h6">
                Eterna Villa
              </Typography>

              <Typography className={styles.cardText}>
                A dramatic villa experience with custom materials
                and layered lighting.
              </Typography>
            </Paper>

            <Paper className={`${styles.glassCard} reveal`} elevation={0}>
              <Typography variant="subtitle2">
                Design Philosophy
              </Typography>

              <Typography variant="h6">
                Modern. Warm. Timeless.
              </Typography>

              <Typography className={styles.cardText}>
                We create interiors that feel rich without losing
                modern simplicity.
              </Typography>
            </Paper>
          </Box>
        </Container>
      </Box>

      {/* SERVICES */}

      <Container maxWidth="xl" className={styles.sectionContainer}>
        <motion.div
          className="reveal"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
        >
          <Typography variant="h3" className={styles.sectionTitle}>
            Signature Services
          </Typography>

          <Typography className={styles.sectionSubtitle}>
            Premium residential and commercial interiors
            with cinematic style.
          </Typography>
        </motion.div>

        <Grid container spacing={4} sx={{ mt: 3 }}>
          {services.slice(0, 4).map((service) => (
            <Grid item xs={12} md={3} key={service.title}>
              <Card className={styles.serviceCard} elevation={0}>
                <CardMedia
                  component="img"
                  image={service.image}
                  alt={service.title}
                  className={styles.serviceMedia}
                />

                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    {service.title}
                  </Typography>

                  <Typography className={styles.cardText}>
                    {service.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* PROJECT SLIDER */}

      <Container maxWidth="xl" className={styles.sectionContainer}>
        <motion.div
          className="reveal"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
        >
          <Typography variant="h3" className={styles.sectionTitle}>
            Featured Projects
          </Typography>

          <Typography className={styles.sectionSubtitle}>
            A curated selection of our luxurious interior transformations.
          </Typography>
        </motion.div>

        <Swiper
          modules={[Autoplay, Pagination]}
          autoplay={{
            delay: 3800,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
          }}
          slidesPerView={1}
          loop
          className={styles.projectSwiper}
        >
          {projects.map((project) => (
            <SwiperSlide key={project.title}>
              <Paper
                className={styles.projectCard}
                elevation={0}
                style={{
                  backgroundImage: `url(${project.image})`,
                }}
              >
                <Box className={styles.projectMeta}>
                  <Typography variant="subtitle2">
                    {project.category}
                  </Typography>

                  <Typography variant="h4">
                    {project.title}
                  </Typography>

                  <Typography>
                    {project.description}
                  </Typography>
                </Box>
              </Paper>
            </SwiperSlide>
          ))}
        </Swiper>
      </Container>

      {/* STATS */}

      <Box className={styles.statsSection}>
        <Container maxWidth="xl">
          <Grid container spacing={3}>
            {statistics.map((item) => (
              <Grid
                item
                xs={6}
                md={3}
                key={item.label}
                className="reveal"
              >
                <Paper className={styles.statCard} elevation={0}>
                  <Typography variant="h4" sx={{ color: '#d4af37' }}>
                    <CountUp end={item.value} duration={2.5} />
                  </Typography>

                  <Typography>
                    {item.label}
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* TESTIMONIALS */}

      <Container maxWidth="xl" className={styles.sectionContainer}>
        <motion.div
          className="reveal"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
        >
          <Typography variant="h3" className={styles.sectionTitle}>
            Client Testimonials
          </Typography>
        </motion.div>

        <Swiper
          modules={[Autoplay, Pagination]}
          autoplay={{
            delay: 4200,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
          }}
          slidesPerView={1}
          loop
          className={styles.testimonialSwiper}
        >
          {testimonials.slice(0, 4).map((item) => (
            <SwiperSlide key={item.name}>
              <Paper className={styles.testimonialCard} elevation={0}>
                <Typography variant="h5">
                  “{item.review}”
                </Typography>

                <Box className={styles.testimonialMeta}>
                  <Typography variant="subtitle1">
                    {item.name}
                  </Typography>

                  <Typography>
                    {item.title}
                  </Typography>
                </Box>
              </Paper>
            </SwiperSlide>
          ))}
        </Swiper>
      </Container>

      {/* FAQ */}

      <Container maxWidth="xl" className={styles.sectionContainer}>
        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <Typography variant="h3" className={styles.sectionTitle}>
              Frequently Asked Questions
            </Typography>

            <FAQAccordion items={faq} />
          </Grid>
        </Grid>
      </Container>

      {/* CTA */}

      <Container maxWidth="xl" className={styles.sectionContainer}>
        <Grid container spacing={4} className={styles.ctaSection}>
          <Grid item xs={12} md={8}>
            <Typography variant="h4">
              Ready to transform your home into a luxury sanctuary?
            </Typography>

            <Typography className={styles.ctaText}>
              Book a consultation and begin your premium
              design journey with UrbanNest Interiors.
            </Typography>
          </Grid>

          <Grid item xs={12} md={4}>
            <Button
              href="/contact"
              variant="contained"
              color="primary"
              size="large"
              fullWidth
            >
              Start Your Project
            </Button>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

export default Home;