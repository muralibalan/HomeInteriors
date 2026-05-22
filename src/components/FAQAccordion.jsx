import { useState } from 'react';
import { Accordion, AccordionSummary, AccordionDetails, Typography } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

function FAQAccordion({ items }) {
  const [expanded, setExpanded] = useState(items[0]?.question || false);

  const handleChange = (question) => (_event, nextExpanded) => {
    setExpanded(nextExpanded ? question : false);
  };

  return (
    <div>
      {items.map((item) => (
        <Accordion key={item.question} expanded={expanded === item.question} onChange={handleChange(item.question)} sx={{ background: 'rgba(16,16,16,0.96)', border: '1px solid rgba(255,255,255,0.08)', mb: 2 }}>
          <AccordionSummary expandIcon={<ExpandMoreIcon sx={{ color: '#d4af37' }} />}>
            <Typography sx={{ color: '#f8f4ef', fontWeight: 600 }}>{item.question}</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography sx={{ color: '#b8aea3' }}>{item.answer}</Typography>
          </AccordionDetails>
        </Accordion>
      ))}
    </div>
  );
}

export default FAQAccordion;
