import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import TrackPanel from '../components/TrackPanel.jsx'
export default function TrackPage() {
  return (<><Navbar /><main className="container" style={{ padding: '7rem 0 4rem', minHeight: '70vh' }}>
    <p className="eyebrow">Petition tracking</p><h1 style={{ fontSize: '3rem', margin: '.5rem 0 1.5rem' }}>Track Your Petition</h1><TrackPanel /></main><Footer /></>)
}
