import React, { useState, useEffect } from 'react';
import { Wrench, CheckCircle2, Clock, MapPin, UserCheck, AlertCircle, Plus, Upload, Check, ExternalLink } from 'lucide-react';
import { api } from '../services/api';

export default function StaffPortal() {
  const [reports, setReports] = useState([]);
  const [filter, setFilter] = useState('all'); // 'all', 'assigned_to_me', 'resolved'
  const [selectedReportForResolve, setSelectedReportForResolve] = useState(null);

  // Resolve Modal State
  const [notes, setNotes] = useState('');
  const [wasteKg, setWasteKg] = useState('');
  const [waterLiters, setWaterLiters] = useState('');
  const [electricityKwh, setElectricityKwh] = useState('');
  const [fixImageUrl, setFixImageUrl] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const currentStaffId = '20000000-0000-0000-0000-000000000001'; // Rajesh Kumar
  const currentStaffName = 'Rajesh Kumar (Sanitation & Waste Crew)';

  useEffect(() => {
    loadReports();
  }, []);

  const loadReports = async () => {
    const res = await api.getReports();
    setReports(res.data || []);
  };

  const handleAssignToMe = async (reportId) => {
    await api.assignReport(reportId, currentStaffId);
    setReports(prev => prev.map(r => r.id === reportId ? {
      ...r,
      assigned_staff_id: currentStaffId,
      assigned_staff_name: 'Rajesh Kumar',
      status: 'assigned'
    } : r));
  };

  const handleStartWork = async (reportId) => {
    await api.updateReport(reportId, { status: 'in_progress' });
    setReports(prev => prev.map(r => r.id === reportId ? {
      ...r,
      status: 'in_progress'
    } : r));
  };

  const handleResolveSubmit = async (e) => {
    e.preventDefault();
    if (!selectedReportForResolve) return;

    setIsSubmitting(true);
    const updatePayload = {
      status: 'resolved',
      resolution_notes: notes || 'Issue resolved and site restored to clean state.',
      resolution_image_url: fixImageUrl || 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=500&auto=format&fit=crop&q=80',
      waste_cleared_kg: Number(wasteKg || 0),
      water_saved_liters: Number(waterLiters || 0),
      electricity_saved_kwh: Number(electricityKwh || 0)
    };

    await api.updateReport(selectedReportForResolve.id, updatePayload);
    setReports(prev => prev.map(r => r.id === selectedReportForResolve.id ? {
      ...r,
      ...updatePayload,
      resolved_at: new Date().toISOString()
    } : r));

    setIsSubmitting(false);
    setSelectedReportForResolve(null);
    setNotes('');
    setWasteKg('');
    setWaterLiters('');
    setElectricityKwh('');
    setFixImageUrl('');
  };

  const filteredReports = reports.filter(r => {
    if (filter === 'assigned_to_me') return r.assigned_staff_id === currentStaffId && r.status !== 'resolved';
    if (filter === 'resolved') return r.status === 'resolved';
    return r.status !== 'resolved'; // 'all' open
  });

  const activeCount = reports.filter(r => r.assigned_staff_id === currentStaffId && r.status !== 'resolved').length;
  const completedCount = reports.filter(r => r.assigned_staff_id === currentStaffId && r.status === 'resolved').length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Staff Header */}
      <div className="eco-card" style={{ background: '#ffffff', padding: '1.5rem 2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.25rem' }}>
              <span className="badge badge-emerald">STAFF ACTION CONSOLE</span>
              <span style={{ fontSize: '0.85rem', color: 'var(--slate-500)', fontFamily: 'var(--font-mono)' }}>
                {currentStaffName}
              </span>
            </div>
            <h2 style={{ fontSize: '1.75rem', color: 'var(--emerald-900)' }}>
              Campus Facilities & Waste Resolution Queue
            </h2>
          </div>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <div style={{ background: 'var(--emerald-50)', padding: '0.5rem 1rem', borderRadius: '10px', textAlign: 'center' }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--slate-500)' }}>YOUR ACTIVE TASKS</div>
              <div style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--emerald-900)' }}>{activeCount}</div>
            </div>
            <div style={{ background: 'var(--emerald-50)', padding: '0.5rem 1rem', borderRadius: '10px', textAlign: 'center' }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--slate-500)' }}>RESOLVED TASKS</div>
              <div style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--emerald-900)' }}>{completedCount}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div style={{ display: 'flex', gap: '0.75rem', borderBottom: '1px solid var(--slate-200)', paddingBottom: '0.75rem' }}>
        <button
          className={`btn btn-sm ${filter === 'all' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setFilter('all')}
        >
          All Open Campus Reports ({reports.filter(r => r.status !== 'resolved').length})
        </button>
        <button
          className={`btn btn-sm ${filter === 'assigned_to_me' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setFilter('assigned_to_me')}
        >
          Assigned to Me ({activeCount})
        </button>
        <button
          className={`btn btn-sm ${filter === 'resolved' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setFilter('resolved')}
        >
          Resolved Archive ({reports.filter(r => r.status === 'resolved').length})
        </button>
      </div>

      {/* Reports List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        {filteredReports.map((rep) => {
          const isResolved = rep.status === 'resolved';
          const isInProgress = rep.status === 'in_progress';
          const isAssigned = rep.status === 'assigned';
          const isSubmitted = rep.status === 'submitted';
          const isMyTask = rep.assigned_staff_id === currentStaffId;

          return (
            <div
              key={rep.id}
              className="eco-card"
              style={{
                borderLeft: isResolved ? '5px solid var(--emerald-500)' : rep.urgency === 'high' ? '5px solid #ef4444' : '5px solid #f97316'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
                <div style={{ flex: 1, minWidth: '300px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.4rem' }}>
                    <span className={`badge ${isResolved ? 'badge-low' : isInProgress ? 'badge-medium' : 'badge-high'}`}>
                      {rep.status.toUpperCase()}
                    </span>
                    <span className="badge badge-emerald">
                      {rep.category.replace('_', ' ').toUpperCase()}
                    </span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--slate-500)', fontFamily: 'var(--font-mono)' }}>
                      ID: {rep.id}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.2rem', color: 'var(--slate-900)', marginBottom: '0.35rem' }}>
                    {rep.title}
                  </h3>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--slate-600)', fontSize: '0.88rem', marginBottom: '0.6rem' }}>
                    <MapPin size={16} color="var(--emerald-700)" />
                    <strong>{rep.location_building}</strong> — {rep.location_room_details}
                  </div>

                  <p style={{ fontSize: '0.9rem', color: 'var(--slate-700)', marginBottom: '0.75rem' }}>
                    {rep.description}
                  </p>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', fontSize: '0.82rem', color: 'var(--slate-500)' }}>
                    <span>Reported by: <strong>{rep.student_name}</strong></span>
                    <span>•</span>
                    <span>Assigned to: <strong>{rep.assigned_staff_name || 'Unassigned'}</strong></span>
                    {rep.image_url && (
                      <>
                        <span>•</span>
                        <a href={rep.image_url} target="_blank" rel="noreferrer" style={{ color: 'var(--emerald-700)', display: 'inline-flex', alignItems: 'center', gap: '0.2rem', fontWeight: 600 }}>
                          View Issue Photo <ExternalLink size={12} />
                        </a>
                      </>
                    )}
                  </div>

                  {isResolved && (
                    <div style={{ marginTop: '0.75rem', padding: '0.75rem 1rem', background: 'var(--emerald-50)', borderRadius: '8px', border: '1px solid rgba(16, 185, 129, 0.25)', fontSize: '0.85rem' }}>
                      <strong style={{ color: 'var(--emerald-900)' }}>Resolution Log:</strong> {rep.resolution_notes}
                      {(rep.waste_cleared_kg > 0 || rep.water_saved_liters > 0 || rep.electricity_saved_kwh > 0) && (
                        <div style={{ marginTop: '0.25rem', color: 'var(--emerald-700)', fontWeight: 600 }}>
                          Impact: {rep.waste_cleared_kg > 0 && `${rep.waste_cleared_kg} kg waste cleared `}
                          {rep.water_saved_liters > 0 && `${rep.water_saved_liters} L water saved `}
                          {rep.electricity_saved_kwh > 0 && `${rep.electricity_saved_kwh} kWh conserved`}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Staff Action Buttons */}
                {!isResolved && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', minWidth: '180px' }}>
                    {isSubmitted && (
                      <button
                        className="btn btn-primary btn-sm"
                        onClick={() => handleAssignToMe(rep.id)}
                      >
                        <UserCheck size={14} /> Assign to Me
                      </button>
                    )}

                    {isAssigned && (
                      <button
                        className="btn btn-secondary btn-sm"
                        onClick={() => handleStartWork(rep.id)}
                      >
                        <Clock size={14} /> Start Work (In Progress)
                      </button>
                    )}

                    <button
                      className="btn btn-primary btn-sm"
                      onClick={() => setSelectedReportForResolve(rep)}
                    >
                      <CheckCircle2 size={14} /> Resolve & Record Waste
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal: Mark Resolved & Record Waste Impact */}
      {selectedReportForResolve && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '1rem' }}>
          <div className="eco-card" style={{ background: '#ffffff', maxWidth: '520px', width: '100%' }}>
            <h3 style={{ fontSize: '1.3rem', color: 'var(--emerald-900)', marginBottom: '0.4rem' }}>
              Mark Resolved & Record Environmental Impact
            </h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--slate-600)', marginBottom: '1.25rem' }}>
              Resolving: <strong>{selectedReportForResolve.title}</strong>
            </p>

            <form onSubmit={handleResolveSubmit}>
              <div className="form-group">
                <label className="form-label">Resolution Actions Taken</label>
                <textarea
                  required
                  rows="3"
                  placeholder="e.g. Replaced leaking valve gasket, stopped water loss. OR Cleared 35kg of mess food waste into compost pit."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="form-input"
                  style={{ resize: 'vertical' }}
                ></textarea>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Waste Cleared (kg)</label>
                  <input
                    type="number"
                    placeholder="e.g. 35"
                    value={wasteKg}
                    onChange={(e) => setWasteKg(e.target.value)}
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Water Saved (Litres)</label>
                  <input
                    type="number"
                    placeholder="e.g. 850"
                    value={waterLiters}
                    onChange={(e) => setWaterLiters(e.target.value)}
                    className="form-input"
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Electricity Conserved (kWh) [Optional]</label>
                <input
                  type="number"
                  placeholder="e.g. 48"
                  value={electricityKwh}
                  onChange={(e) => setElectricityKwh(e.target.value)}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Proof / After-Photo URL</label>
                <input
                  type="url"
                  placeholder="https://... photo of resolved issue"
                  value={fixImageUrl}
                  onChange={(e) => setFixImageUrl(e.target.value)}
                  className="form-input"
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setSelectedReportForResolve(null)}
                >
                  Cancel
                </button>
                <button type="submit" disabled={isSubmitting} className="btn btn-primary">
                  {isSubmitting ? 'Recording...' : 'Confirm Resolution'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
