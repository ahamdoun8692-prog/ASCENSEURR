import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { Home } from '@/pages/Home';
import { Ascenseurs } from '@/pages/Ascenseurs';
import { MonteCharges } from '@/pages/MonteCharges';
import { Modernisation } from '@/pages/Modernisation';
import { Services } from '@/pages/Services';
import { Segments } from '@/pages/Segments';
import { About } from '@/pages/About';
import { Contact } from '@/pages/Contact';
import { AvisClients } from '@/pages/AvisClients';

function App() {
  return <BrowserRouter><Routes><Route element={<Layout />}><Route path="/" element={<Home />} /><Route path="/ascenseurs" element={<Ascenseurs />} /><Route path="/monte-charges" element={<MonteCharges />} /><Route path="/modernisation" element={<Modernisation />} /><Route path="/services" element={<Services />} /><Route path="/segments" element={<Segments />} /><Route path="/a-propos" element={<About />} /><Route path="/avis" element={<AvisClients />} /><Route path="/contact" element={<Contact />} /></Route></Routes></BrowserRouter>;
}

export default App;
