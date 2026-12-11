import React, { useState, useEffect } from 'react';
import { PlusCircle, Send, CheckCircle2, AlertTriangle, Clock, MapPin, Upload, Sparkles, Droplets, Trash2, Zap, Utensils, Award, Leaf, Eye } from 'lucide-react';
import { api } from '../services/api';

export default function StudentPortal({ activeSubView, setActiveSubView }) {
  const [reports, setReports] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState(null);

  // Form State
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('food_waste');
  const [building, setBuilding] = useState('Central Canteen');
  const [roomDetails, setRoomDetails] = useState('');
  const [urgency, setUrgency] = useState('medium');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  // Selected report for detail view
  const [selectedReport, setSelectedReport] = useState(null);

  const categories = [
    { id: 'food_waste', label: 'Food Waste', icon: Utensils, desc: 'Canteen/mess leftovers, unsegregated food waste' },
    { id: 'overflowing_bins', label: 'Overflowing Bins', icon: Trash2, desc: 'Dumpsters & corridor bins overflowing' },
    { id: 'water_leak', label: 'Water Leak', icon: Droplets, desc: 'Restroom valves, leaking pipes' },
    { id: 'electricity_lights', label: 'Lights / AC Left On', icon: Zap, desc: 'Empty rooms with running equipment' },
    { id: 'plastic_litter', label: 'Plastic Litter', icon: Trash2, desc: 'Grounds, court, or garden litter' },
  ];

  const buildings = [
    'Central Canteen',
    'Hostel Block-A',
    'Hostel Block-B',
    'Hostel Block-C',
    'Academic Block A',
    'Academic Block B',
    'Central Library',
    'Science & Engineering Labs',
    'Sports Complex & Grounds'
  ];

  useEffect(() => {
    loadStudentReports();
  }, []);

  const loadStudentReports = async () => {
    const res = await api.getReports({ myReports: 'true' });
    setReports(res.data || []);
  };

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(null), 4000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !description) return;

    setIsSubmitting(true);
    const newReportData = {
      title,
      category,
      location_building: building,
      location_room_details: roomDetails || 'Common Area',
      urgency,
      description,
      image_url: imageUrl || 'https://images.unsplash.com/photo-1530587191325-3db32d826c18?w=500&auto=format&fit=crop&q=80'
    };

    const res = await api.createReport(newReportData);
    setReports(prev => [res.report, ...prev]);
    setIsSubmitting(false);
    showToast('✅ Report filed! Staff have been notified. +20 Green Points');

    // Reset Form
    setTitle('');
    setRoomDetails('');
    setDescription('');
    setImageUrl('');
  };

  const getStatusConfig = (status) => {
    switch (status) {
      case 'resolved': return { badge: 'badge-low', color: 'var(--emerald-700)', label: 'RESOLVED' };
      case 'in_progress': return { badge: 'badge-medium', color: '#b45309', label: 'IN PROGRESS' };
      case 'assigned': return { badge: 'badge-emerald', color: 'var(--emerald-700)', label: 'ASSIGNED' };
      default: return { badge: 'badge-high', color: 'var(--severity-high)', label: 'SUBMITTED' };
    }
  };

  const getUrgencyConfig = (urg) => {
    switch (urg) {
      case 'emergency': return { color: '#ef4444', bg: '#fef2f2' };
      case 'high': return { color: '#f97316', bg: '#fff7ed' };
      case 'medium': return { color: '#eab308', bg: '#fefce8' };
      default: return { color: '#10b981', bg: '#ecfdf5' };
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Student Banner */}
      <div className="eco-card" style={{ background: '#ffffff', padding: '1.5rem 2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.25rem' }}>
              <span className="badge badge-emerald">STUDENT PORTAL</span>
              <span style={{ fontSize: '0.85rem', color: 'var(--slate-500)', fontFamily: 'var(--font-mono)' }}>
                AARAV SHARMA (HOSTEL BLOCK-C)
              </span>
            </div>
            <h2 style={{ fontSize: '1.75rem', color: 'var(--emerald-900)' }}>
              Report Campus Wastage & Environmental Issues
            </h2>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', background: 'var(--emerald-50)', padding: '0.6rem 1.25rem', borderRadius: '12px', border: '1px solid rgba(16, 185, 129, 0.25)' }}>
            <Award size={22} color="var(--emerald-700)" />
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--emerald-800)', fontWeight: 600 }}>YOUR GREEN POINTS</div>
              <div style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--emerald-900)', fontFamily: 'var(--font-mono)' }}>140 pts</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid: Form on Left, Student Reports on Right */}
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.25fr) minmax(0, 1fr)', gap: '2rem' }}>
        {/* Report Filing Form */}
        <div className="eco-card">
          <div className="eco-card-header">
            <div>
              <h3 style={{ fontSize: '1.3rem', color: 'var(--emerald-900)' }}>
                <PlusCircle size={20} style={{ marginRight: '0.4rem', verticalAlign: 'text-bottom' }} />
                File a Campus Waste Report
              </h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--slate-500)', marginTop: '0.25rem' }}>
                Spot an issue? Report it immediately to alert campus maintenance staff.
              </p>
            </div>
            <span className="badge badge-emerald">+20 Green Pts</span>
          </div>

          <form onSubmit={handleSubmit}>
            {/* Category Tiles */}
            <div className="form-group">
              <label className="form-label">1. Select Waste Category</label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '0.6rem' }}>
                {categories.map((c) => {
                  const Icon = c.icon;
                  const isSelected = category === c.id;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setCategory(c.id)}
                      style={{
                        padding: '0.75rem 0.5rem',
                        borderRadius: '10px',
                        border: isSelected ? '2px solid var(--emerald-600)' : '1px solid var(--slate-200)',
                        background: isSelected ? 'var(--emerald-50)' : '#ffffff',
                        cursor: 'pointer',
                        textAlign: 'center',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '0.35rem',
                        transition: 'all 0.15s ease',
                        fontFamily: 'var(--font-body)'
                      }}
                    >
                      <Icon size={20} color={isSelected ? 'var(--emerald-700)' : 'var(--slate-600)'} />
                      <span style={{ fontSize: '0.78rem', fontWeight: 600, color: isSelected ? 'var(--emerald-900)' : 'var(--slate-700)' }}>
                        {c.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Title */}
            <div className="form-group">
              <label className="form-label">2. Issue Title</label>
              <input
                type="text"
                required
                placeholder="e.g. Broken water tap running continuously in 2nd floor restroom"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="form-input"
              />
            </div>

            {/* Location & Room */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Campus Building / Area</label>
                <select
                  value={building}
                  onChange={(e) => setBuilding(e.target.value)}
                  className="form-select"
                >
                  {buildings.map((b) => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Room or Specific Spot</label>
                <input
                  type="text"
                  placeholder="e.g. 2nd Floor Washroom / Room 302"
                  value={roomDetails}
                  onChange={(e) => setRoomDetails(e.target.value)}
                  className="form-input"
                />
              </div>
            </div>

            {/* Urgency Priority */}
            <div className="form-group">
              <label className="form-label">Urgency Level</label>
              <div style={{ display: 'flex', gap: '0.6rem' }}>
                {['low', 'medium', 'high', 'emergency'].map((lvl) => {
                  const urg = getUrgencyConfig(lvl);
                  const isActive = urgency === lvl;
                  return (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setUrgency(lvl)}
                      style={{
                        flex: 1,
                        textTransform: 'capitalize',
                        padding: '0.5rem 0.75rem',
                        borderRadius: '8px',
                        border: isActive ? `2px solid ${urg.color}` : '1px solid var(--slate-200)',
                        background: isActive ? urg.bg : '#ffffff',
                        color: isActive ? urg.color : 'var(--slate-600)',
                        cursor: 'pointer',
                        fontSize: '0.85rem',
                        fontWeight: isActive ? 600 : 400,
                        transition: 'all 0.15s ease',
                        fontFamily: 'var(--font-body)'
                      }}
                    >
                      {lvl}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Description */}
            <div className="form-group">
              <label className="form-label">Description of Issue</label>
              <textarea
                required
                rows="3"
                placeholder="Describe what is being wasted, how long it has been occurring, or what needs immediate attention..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="form-input"
                style={{ resize: 'vertical' }}
              ></textarea>
            </div>

            {/* Photo URL */}
            <div className="form-group">
              <label className="form-label">Photo Evidence URL (Optional)</label>
              <input
                type="url"
                placeholder="https://... photo of the issue"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                className="form-input"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn btn-primary btn-lg"
              style={{ width: '100%', marginTop: '0.5rem' }}
            >
              <Send size={18} /> {isSubmitting ? 'Submitting...' : 'Submit Report & Earn +20 Pts'}
            </button>
          </form>
        </div>

        {/* Right Column: Track My Reports */}
        <div className="eco-card">
          <div className="eco-card-header">
            <div>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--emerald-900)' }}>
                My Reports ({reports.length})
              </h3>
              <p style={{ fontSize: '0.82rem', color: 'var(--slate-500)' }}>
                Real-time status updates as staff addresses your report
              </p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <span className="live-dot"></span>
              <span style={{ fontSize: '0.75rem', color: 'var(--emerald-700)', fontWeight: 600, fontFamily: 'var(--font-mono)' }}>LIVE</span>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxHeight: '720px', overflowY: 'auto' }}>
            {reports.length === 0 && (
              <div className="empty-state">
                <div className="empty-state-icon">
                  <Leaf size={28} />
                </div>
                <h4>No Reports Yet</h4>
                <p>Submit your first campus waste report to start tracking your environmental impact.</p>
              </div>
            )}

            {reports.map((rep) => {
              const statusCfg = getStatusConfig(rep.status);
              return (
                <div
                  key={rep.id}
                  style={{
                    padding: '1.1rem',
                    borderRadius: '12px',
                    border: rep.status === 'resolved' ? '1px solid rgba(16, 185, 129, 0.4)' : '1px solid var(--slate-200)',
                    background: rep.status === 'resolved' ? 'rgba(236, 253, 245, 0.5)' : '#ffffff',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.6rem',
                    cursor: 'pointer',
                    transition: 'all 0.15s ease'
                  }}
                  onClick={() => setSelectedReport(rep)}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span className={`badge ${statusCfg.badge}`}>
                      {statusCfg.label}
                    </span>
                    <span style={{ fontSize: '0.72rem', color: 'var(--slate-400)', fontFamily: 'var(--font-mono)' }}>
                      {rep.id}
                    </span>
                  </div>

                  <div style={{ fontWeight: 600, fontSize: '0.98rem', color: 'var(--slate-900)' }}>
                    {rep.title}
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.82rem', color: 'var(--slate-600)' }}>
                    <MapPin size={14} color="var(--emerald-700)" />
                    <span>{rep.location_building} — {rep.location_room_details}</span>
                  </div>

                  {/* Status Progress Line */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginTop: '0.35rem', fontSize: '0.78rem', color: 'var(--slate-500)' }}>
                    {rep.status === 'resolved' ? (
                      <span style={{ color: 'var(--emerald-800)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                        <CheckCircle2 size={14} /> Fixed by {rep.assigned_staff_name || 'Staff'}
                      </span>
                    ) : rep.status === 'in_progress' ? (
                      <span style={{ color: '#b45309', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                        <Clock size={14} /> In Progress with {rep.assigned_staff_name || 'Staff'}
                      </span>
                    ) : rep.status === 'assigned' ? (
                      <span style={{ color: 'var(--emerald-700)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                        <Clock size={14} /> Assigned to {rep.assigned_staff_name || 'Staff'}
                      </span>
                    ) : (
                      <span style={{ color: 'var(--slate-600)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                        <Clock size={14} /> Queued for staff review
                      </span>
                    )}
                  </div>

                  {rep.resolution_notes && (
                    <div style={{ fontSize: '0.8rem', color: 'var(--emerald-900)', background: 'var(--emerald-50)', padding: '0.4rem 0.6rem', borderRadius: '6px' }}>
                      <strong>Resolution:</strong> {rep.resolution_notes}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Report Detail Modal */}
      {selectedReport && (
        <div className="modal-backdrop" onClick={() => setSelectedReport(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '560px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <h3 style={{ fontSize: '1.2rem', color: 'var(--emerald-900)' }}>Report Details</h3>
              <span className={`badge ${getStatusConfig(selectedReport.status).badge}`}>
                {getStatusConfig(selectedReport.status).label}
              </span>
            </div>

            <h4 style={{ fontSize: '1.05rem', color: 'var(--slate-900)', marginBottom: '0.75rem' }}>{selectedReport.title}</h4>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '1rem' }}>
              <div style={{ background: 'var(--slate-50)', padding: '0.6rem 0.85rem', borderRadius: '8px' }}>
                <div style={{ fontSize: '0.72rem', color: 'var(--slate-500)', fontFamily: 'var(--font-mono)' }}>CATEGORY</div>
                <div style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--slate-800)', textTransform: 'capitalize' }}>
                  {selectedReport.category.replace('_', ' ')}
                </div>
              </div>
              <div style={{ background: 'var(--slate-50)', padding: '0.6rem 0.85rem', borderRadius: '8px' }}>
                <div style={{ fontSize: '0.72rem', color: 'var(--slate-500)', fontFamily: 'var(--font-mono)' }}>LOCATION</div>
                <div style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--slate-800)' }}>
                  {selectedReport.location_building}
                </div>
              </div>
              <div style={{ background: 'var(--slate-50)', padding: '0.6rem 0.85rem', borderRadius: '8px' }}>
                <div style={{ fontSize: '0.72rem', color: 'var(--slate-500)', fontFamily: 'var(--font-mono)' }}>URGENCY</div>
                <div style={{ fontSize: '0.88rem', fontWeight: 600, color: getUrgencyConfig(selectedReport.urgency || 'medium').color, textTransform: 'capitalize' }}>
                  {selectedReport.urgency || 'Medium'}
                </div>
              </div>
              <div style={{ background: 'var(--slate-50)', padding: '0.6rem 0.85rem', borderRadius: '8px' }}>
                <div style={{ fontSize: '0.72rem', color: 'var(--slate-500)', fontFamily: 'var(--font-mono)' }}>ASSIGNED TO</div>
                <div style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--slate-800)' }}>
                  {selectedReport.assigned_staff_name || 'Unassigned'}
                </div>
              </div>
            </div>

            <p style={{ fontSize: '0.9rem', color: 'var(--slate-700)', marginBottom: '1rem', lineHeight: 1.6 }}>
              {selectedReport.description}
            </p>

            {selectedReport.resolution_notes && (
              <div style={{ background: 'var(--emerald-50)', padding: '0.75rem 1rem', borderRadius: '8px', marginBottom: '1rem' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--emerald-800)', fontWeight: 600, marginBottom: '0.25rem' }}>RESOLUTION LOG</div>
                <div style={{ fontSize: '0.88rem', color: 'var(--emerald-900)' }}>{selectedReport.resolution_notes}</div>
              </div>
            )}

            <button className="btn btn-secondary" onClick={() => setSelectedReport(null)} style={{ width: '100%' }}>
              Close
            </button>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div className="toast-success">
          <CheckCircle2 size={18} />
          {toast}
        </div>
      )}
    </div>
  );
}
