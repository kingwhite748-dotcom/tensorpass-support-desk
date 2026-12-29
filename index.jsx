import React from 'react';
import { createRoot } from 'react-dom/client';
import SupportDesk from './app/support-desk';
import './app/globals.css';
import './app/polish.css';

createRoot(document.getElementById('root')).render(<SupportDesk siteKey={process.env.TENSORPASS_SITE_KEY} />);
