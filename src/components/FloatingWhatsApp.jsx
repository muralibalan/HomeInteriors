import { IconButton } from '@mui/material';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import styles from './FloatingWhatsApp.module.css';

function FloatingWhatsApp() {
  return (
    <a
      className={styles.whatsappButton}
      href="https://wa.me/919999999999?text=Hello%20UrbanNest%20Interiors,%20I%20would%20like%20a%20consultation."
      target="_blank"
      rel="noreferrer"
    >
      <IconButton size="large" color="primary">
        <WhatsAppIcon />
      </IconButton>
      <div>
        <strong>Chat Now</strong>
        <span>Instant luxury consultation</span>
      </div>
      <OpenInNewIcon className={styles.externalIcon} />
    </a>
  );
}

export default FloatingWhatsApp;
