import React from 'react';
import { Leaf, Shield, CheckCircle } from 'lucide-react';

export default function Footer({ onNavigate }) {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-brand">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <div className="brand-icon-wrapper" style={{ width: '32px', height: '32px' }}>
              <Leaf size={18} />
            </div>
            <span style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--emerald-900)' }}>
              Glitch<span style={{ color: 'var(--emerald-500)' }}>2</span>Green
            </span>
          </div>
          <p>
            Campus Waste & Facility Management platform empowering students, maintenance staff, and administrators to detect and eliminate waste across hostels, cafeterias, and academic blocks.
          </p>
          <div style={{ marginTop: '1rem', display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
            <span className="badge badge-emerald">Zero Campus Waste</span>
            <span className="badge badge-emerald">Water & Energy Conservation</span>
          </div>
        </div>

        <div className="footer-links">
          <h4>Campus Portals</h4>
          <ul>
            <li><a href="#student" onClick={(e) => { e.preventDefault(); onNavigate('student'); }}>Student Portal (File Report)</a></li>
            <li><a href="#staff" onClick={(e) => { e.preventDefault(); onNavigate('staff'); }}>Staff Portal (Tasks & Fixes)</a></li>
            <li><a href="#admin" onClick={(e) => { e.preventDefault(); onNavigate('admin'); }}>Admin Governance Hub</a></li>
          </ul>
        </div>

        <div className="footer-links">
          <h4>Waste Categories</h4>
          <ul>
            <li><a href="#food">Mess & Canteen Food Surplus</a></li>
            <li><a href="#water">Restroom & Pipe Water Leaks</a></li>
            <li><a href="#electricity">Empty Room Lights & ACs</a></li>
            <li><a href="#plastic">Plastic & Packaging Litter</a></li>
            <li><a href="#bins">Overflowing Dumpsters & Bins</a></li>
          </ul>
        </div>

        <div className="footer-links">
          <h4>Architecture</h4>
          <ul>
            <li><a href="#react">React.js Single Page App</a></li>
            <li><a href="#node">Node.js + Express Backend</a></li>
            <li><a href="#supabase">Supabase PostgreSQL Schema</a></li>
            <li><a href="#stitch">Stitch MCP Design System</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div>
          © 2026 Glitch2Green Campus Systems. Spot Campus Waste. Fix the Future.
        </div>
        <div style={{ display: 'flex', gap: '1.5rem' }}>
          <span>Campus Sustainability Initiative</span>
          <span>Zero Food & Water Waste</span>
        </div>
      </div>
    </footer>
  );
}
