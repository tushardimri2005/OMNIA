import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Index from './pages/Index'
import Aurora from './pages/Aurora'
import Omnia from './pages/Omnia'
import Lumina from './pages/Lumina'
import Vox from './pages/Vox'
import Orbis from './pages/Orbis'
import Beacon from './pages/Beacon'
import Nexus from './pages/Nexus'
import Chronos from './pages/Chronos'
import Flux from './pages/Flux'
import Prisma from './pages/Prisma'
import Saga from './pages/Saga'
import Aether from './pages/Aether'
import Elan from './pages/Elan'
import Voyageur from './pages/Voyageur'
import Porta from './pages/Porta'
import FluxLedger from './pages/FluxLedger'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/aurora" element={<Aurora />} />
        <Route path="/omnia" element={<Omnia />} />
        <Route path="/lumina" element={<Lumina />} />
        <Route path="/vox" element={<Vox />} />
        <Route path="/orbis" element={<Orbis />} />
        <Route path="/beacon" element={<Beacon />} />
        <Route path="/nexus" element={<Nexus />} />
        <Route path="/chronos" element={<Chronos />} />
        <Route path="/flux" element={<Flux />} />
        <Route path="/prisma" element={<Prisma />} />
        <Route path="/saga" element={<Saga />} />
        <Route path="/aether" element={<Aether />} />
        <Route path="/elan" element={<Elan />} />
        <Route path="/voyageur" element={<Voyageur />} />
        <Route path="/porta" element={<Porta />} />
        <Route path="/flux-ledger" element={<FluxLedger />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App

