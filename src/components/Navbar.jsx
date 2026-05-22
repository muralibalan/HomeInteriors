import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { AppBar, Toolbar, Box, Button, IconButton, useTheme } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import styles from './Navbar.module.css';

const links = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Projects', path: '/projects' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Testimonials', path: '/testimonials' },
  { label: 'Pricing', path: '/pricing' },
  { label: 'Blog', path: '/blog' },
  { label: 'Contact', path: '/contact' },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const theme = useTheme();

  return (
    <AppBar className={styles.appbar} position="sticky" elevation={0}>
      <Toolbar className={styles.toolbar}>
        <Box className={styles.brand}>
          <span className={styles.logoMark}>UN</span>
          <Box>
            <strong>UrbanNest Interiors</strong>
            <p>Luxury home interior design</p>
          </Box>
        </Box>

        <Box className={`${styles.navLinks} ${open ? styles.active : ''}`}>
          {links.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => (isActive ? styles.activeLink : styles.link)}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
        </Box>

        <Button
          className={styles.cta}
          variant="contained"
          color="primary"
          onClick={() => setOpen(false)}
          component={NavLink}
          to="/contact"
        >
          Book Consultation
        </Button>

        <IconButton className={styles.menuToggle} onClick={() => setOpen((prev) => !prev)}>
          {open ? <CloseIcon /> : <MenuIcon />}
        </IconButton>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
