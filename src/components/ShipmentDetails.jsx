import { X, Package, MapPin, Truck, UserRound, FileText, Clock3 } from "lucide-react";

function StatusPill({ status }) {
  return <span className={`status-pill ${status.toLowerCase().replaceAll(" ", "-")}`}><span />{status}</span>;
}

export default function ShipmentDetails({ shipment, onClose, onStatusChange }) {
  if (!shipment) return null;

  return (
    <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <aside className="detail-panel" role="dialog" aria-modal="true" aria-labelledby="detail-title">
        <div className="detail-header">
          <div><div className="eyebrow">SHIPMENT DETAILS</div><h2 id="detail-title">{shipment.id}</h2></div>
          <button className="icon-button close-button" onClick={onClose} aria-label="Close details"><X /></button>
        </div>
        <div className="detail-body">
          <div className="detail-summary">
            <div><span className="muted small">Current status</span><div className="detail-status"><StatusPill status={shipment.status} /></div></div>
            <div><span className="muted small">Estimated delivery</span><strong>{shipment.eta}</strong></div>
          </div>
          <section className="detail-section">
            <h3><MapPin size={16} /> Route information</h3>
            <div className="route-box">
              <div><span className="route-dot origin-dot" /><div><span className="muted small">ORIGIN</span><strong>{shipment.origin}</strong></div></div>
              <div className="route-line" />
              <div><span className="route-dot destination-dot" /><div><span className="muted small">DESTINATION</span><strong>{shipment.destination}</strong></div></div>
            </div>
          </section>
          <section className="detail-section">
            <h3><Truck size={16} /> Carrier information</h3>
            <div className="info-grid">
              <div><span className="muted small">Carrier</span><strong>{shipment.carrier}</strong></div>
              <div><span className="muted small">Transport mode</span><strong>{shipment.mode}</strong></div>
              <div><span className="muted small">Reference</span><strong>{shipment.reference}</strong></div>
              <div><span className="muted small">Driver</span><strong><UserRound size={13} /> {shipment.driver}</strong></div>
            </div>
          </section>
          <section className="detail-section">
            <h3><Clock3 size={16} /> Tracking timeline</h3>
            <div className="timeline">
              {shipment.milestones.map((milestone, index) => (
                <div className={`timeline-item ${milestone.done ? "complete" : ""}`} key={`${milestone.label}-${index}`}>
                  <span className="timeline-marker" />
                  <div><strong>{milestone.label}</strong><span className="muted small">{milestone.time}</span></div>
                </div>
              ))}
            </div>
          </section>
          <section className="detail-section update-section">
            <h3><FileText size={16} /> Operations action</h3>
            <p className="muted small">Update the shipment status to simulate an operations-team action.</p>
            <label htmlFor="status-update">Shipment status</label>
            <select id="status-update" value={shipment.status} onChange={(event) => onStatusChange(shipment.id, event.target.value)}>
              {["Booked", "In transit", "At risk", "Delayed", "Delivered"].map((status) => <option key={status}>{status}</option>)}
            </select>
          </section>
        </div>
      </aside>
    </div>
  );
}
