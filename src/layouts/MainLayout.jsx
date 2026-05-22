import { Box } from '@mui/material';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import ScrollProgress from '../components/ScrollProgress.jsx';
import FloatingWhatsApp from '../components/FloatingWhatsApp.jsx';
import ConsultationModal from '../components/ConsultationModal.jsx';
import useSmoothScroll from '../hooks/useSmoothScroll.js';

function MainLayout({ children }) {
  useSmoothScroll();

  return (
    <Box sx={{ position: 'relative' }}>
      <ScrollProgress />
      <Navbar />
      <Box component="main">{children}</Box>
      <Footer />
      <FloatingWhatsApp />
      <ConsultationModal />
    </Box>
  );
}

export default MainLayout;
