import { useEffect, useState } from 'react';
import { Box, Button, Dialog, DialogContent, TextField, Typography } from '@mui/material';
import { motion } from 'framer-motion';

function ConsultationModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setOpen(true), 5200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Dialog open={open} onClose={() => setOpen(false)} PaperProps={{ sx: { borderRadius: 4, overflow: 'hidden' } }}>
      <DialogContent sx={{ p: 4, background: 'rgba(12,12,12,0.95)', color: '#f8f4ef' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Typography variant="h5" sx={{ mb: 1, fontFamily: 'Playfair Display, serif' }}>
            Begin Your Luxury Transformation
          </Typography>
          <Typography sx={{ color: '#c0b6aa', mb: 3 }}>
            Book a private consultation with UrbanNest Interiors and elevate your home into a masterpiece.
          </Typography>
          <Box component="form" noValidate sx={{ display: 'grid', gap: 16 }}>
            <TextField label="Name" fullWidth />
            <TextField label="Email" fullWidth />
            <TextField label="Project Brief" fullWidth multiline rows={3} />
            <Button variant="contained" color="primary" onClick={() => setOpen(false)}>
              Reserve Consultation
            </Button>
          </Box>
        </motion.div>
      </DialogContent>
    </Dialog>
  );
}

export default ConsultationModal;
