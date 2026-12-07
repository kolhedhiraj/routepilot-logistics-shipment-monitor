import { ArrowUpRight, MapPin, MoreHorizontal } from "lucide-react";

function StatusPill({ status }) {
  const className = status.toLowerCase().replaceAll(" ", "-");
  return <span className={`status-pill ${className}`}><span />{status}</span>;
}

export default function ShipmentTable({ shipments, onSelect }) {
  if (!shipments.length) {
    return (
      <div className="empty-state">
        <div className="empty-icon"><MapPin size={22} /></div>
        <h3>No shipments found</h3>
        <p>Try changing your search or clearing the filters.</p>
      </div>
    );
  }

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>SHIPMENT / CUSTOMER</th>
            <th>ROUTE</th>
            <th>STATUS</th>
            <th>EST. DELIVERY</th>
            <th>PROGRESS</th>
            <th aria-label="Actions" />
          </tr>
        </thead>
        <tbody>
          {shipments.map((shipment) => (
            <tr key={shipment.id} onClick={() => onSelect(shipment)} tabIndex={0}
              onKeyDown={(event) => event.key === "Enter" && onSelect(shipment)}>
              <td>
                <div className="shipment-id">{shipment.id}</div>
                <div className="muted small">{shipment.customer}</div>
              </td>
              <td>
                <div className="route-cell">{shipment.origin} <ArrowUpRight size={13} /> {shipment.destination}</div>
                <div className="muted small">{shipment.carrier} · {shipment.mode}</div>
              </td>
              <td><StatusPill status={shipment.status} /></td>
              <td><span className="eta">{shipment.eta}</span><div className="muted small">Updated {shipment.lastUpdate}</div></td>
              <td>
                <div className="progress-cell">
                  <div className="progress-track"><span style={{ width: `${shipment.progress}%` }} /></div>
                  <span>{shipment.progress}%</span>
                </div>
              </td>
              <td><button className="icon-button" aria-label={`View ${shipment.id}`}><MoreHorizontal size={18} /></button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
