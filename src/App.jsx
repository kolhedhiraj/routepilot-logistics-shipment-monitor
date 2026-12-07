import { useMemo, useState } from "react";
import {
  Activity, AlertTriangle, ArrowDownRight, ArrowUpRight, Bell, CheckCircle2,
  ChevronDown, CircleHelp, Clock3, Filter, LayoutDashboard, MapPinned,
  Package, Plus, Search, Settings2, SlidersHorizontal, Truck, X, Menu
} from "lucide-react";
import { initialShipments } from "./data/shipments";
import ShipmentTable from "./components/ShipmentTable";
import ShipmentDetails from "./components/ShipmentDetails";

const filters = ["All shipments", "In transit", "Delayed", "At risk", "Delivered"];

function MetricCard({ label, value, note, icon: Icon, tone, trend }) {
  return (
    <article className="metric-card">
      <div className="metric-top"><span>{label}</span><span className={`metric-icon ${tone}`}><Icon size={18} /></span></div>
      <div className="metric-value">{value}</div>
      <div className="metric-note">{trend && <span className={trend === "up" ? "trend-up" : "trend-down"}>{trend === "up" ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}</span>}{note}</div>
    </article>
  );
}

export default function App() {
  const [shipments, setShipments] = useState(initialShipments);
  const [activeFilter, setActiveFilter] = useState("All shipments");
  const [search, setSearch] = useState("");
  const [selectedShipment, setSelectedShipment] = useState(null);
  const [sortBy, setSortBy] = useState("recent");
  const [showFilters, setShowFilters] = useState(false);
  const [priority, setPriority] = useState("All priorities");
  const [showNewNotice, setShowNewNotice] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const visibleShipments = useMemo(() => {
    const query = search.trim().toLowerCase();
    return shipments
      .filter((shipment) => activeFilter === "All shipments" || shipment.status === activeFilter)
      .filter((shipment) => priority === "All priorities" || shipment.priority === priority)
      .filter((shipment) => !query || [
        shipment.id, shipment.customer, shipment.origin, shipment.destination, shipment.carrier
      ].some((value) => value.toLowerCase().includes(query)))
      .sort((a, b) => sortBy === "progress" ? b.progress - a.progress : a.id.localeCompare(b.id));
  }, [shipments, activeFilter, priority, search, sortBy]);

  const metrics = useMemo(() => ({
    total: shipments.length,
    transit: shipments.filter((item) => item.status === "In transit").length,
    delayed: shipments.filter((item) => item.status === "Delayed" || item.status === "At risk").length,
    delivered: shipments.filter((item) => item.status === "Delivered").length
  }), [shipments]);

  function updateShipmentStatus(id, status) {
    setShipments((current) => current.map((item) => item.id === id ? { ...item, status } : item));
    setSelectedShipment((current) => current?.id === id ? { ...current, status } : current);
  }

  function resetFilters() {
    setSearch("");
    setActiveFilter("All shipments");
    setPriority("All priorities");
  }

  return (
    <div className={`app-shell ${sidebarOpen ? "sidebar-open" : ""}`}>
      <aside className="sidebar">
        <div className="brand"><div className="brand-mark"><Package size={20} /></div><span>route<span className="brand-light">pilot</span></span></div>
        <div className="workspace-label">WORKSPACE</div>
        <nav>
          <a className="nav-link active" href="#overview" onClick={() => setSidebarOpen(false)}><LayoutDashboard size={17} /> Overview</a>
          <a className="nav-link" href="#shipments" onClick={() => setSidebarOpen(false)}><Truck size={17} /> Shipments <span className="nav-count">{metrics.total}</span></a>
          <a className="nav-link" href="#alerts" onClick={(event) => { event.preventDefault(); setActiveFilter("Delayed"); setSidebarOpen(false); }}><Bell size={17} /> Exceptions <span className="alert-count">{metrics.delayed}</span></a>
          <a className="nav-link" href="#tracking" onClick={() => setSidebarOpen(false)}><MapPinned size={17} /> Live tracking</a>
        </nav>
        <div className="sidebar-bottom">
          <div className="help-card"><div className="help-icon"><CircleHelp size={17} /></div><strong>Need a hand?</strong><p>Visit the operations guide for tips.</p><button onClick={() => setShowNewNotice(true)}>View guide <ArrowUpRight size={13} /></button></div>
          <a className="nav-link" href="#settings" onClick={() => setSidebarOpen(false)}><Settings2 size={17} /> Settings</a>
          <div className="profile"><div className="avatar">DK</div><div><strong>Dhiraj Kolhe</strong><span>Operations manager</span></div><ChevronDown size={15} /></div>
        </div>
      </aside>
      {sidebarOpen && <button className="sidebar-scrim" aria-label="Close navigation" onClick={() => setSidebarOpen(false)} />}

      <main className="main-content" id="overview">
        <header className="topbar">
          <button className="sidebar-toggle" aria-label={sidebarOpen ? "Close navigation" : "Open navigation"} aria-expanded={sidebarOpen} onClick={() => setSidebarOpen((open) => !open)}><Menu size={19} /></button>
          <div className="breadcrumbs">Workspace <span>/</span> <strong>Overview</strong></div>
          <div className="topbar-actions">
            <span className="system-status"><span /> All systems operational</span>
            <button className="icon-button notification-button" aria-label="Notifications" onClick={() => setShowNewNotice(true)}><Bell size={18} /><i /></button>
            <div className="top-avatar">DK</div>
          </div>
        </header>

        <div className="page-content">
          <section className="page-heading">
            <div><div className="eyebrow">MONDAY, 07 DECEMBER 2026</div><h1>Shipment overview</h1><p>Here’s what’s happening across your shipments today.</p></div>
            <button className="primary-button" onClick={() => setShowNewNotice(true)}><Plus size={17} /> New shipment</button>
          </section>

          <section className="metrics-grid" aria-label="Shipment summary">
            <MetricCard label="Total shipments" value={metrics.total} note="Across all active records" icon={Package} tone="blue" />
            <MetricCard label="In transit" value={metrics.transit} note="Currently moving" icon={Truck} tone="purple" trend="up" />
            <MetricCard label="Delayed / at risk" value={metrics.delayed} note="Needs attention" icon={AlertTriangle} tone="orange" trend="down" />
            <MetricCard label="Delivered" value={metrics.delivered} note="Successfully completed" icon={CheckCircle2} tone="green" />
          </section>

          <section className="insight-banner">
            <div className="insight-icon"><Activity size={19} /></div>
            <div className="insight-copy"><strong>Keep an eye on shipments that need attention</strong><span>{metrics.delayed} shipment(s) are delayed or at risk. Review exceptions to help prevent missed delivery commitments.</span></div>
            <button onClick={() => setActiveFilter("At risk")}>Review at-risk <ArrowUpRight size={14} /></button>
          </section>

          <section className="shipments-card" id="shipments">
            <div className="section-heading"><div><h2>Shipments</h2><p>Track, search and manage your shipment activity.</p></div><button className="secondary-button" onClick={() => setShowFilters(!showFilters)}><SlidersHorizontal size={15} /> Filters <ChevronDown size={14} /></button></div>
            <div className="filter-tabs" role="tablist" aria-label="Filter by shipment status">
              {filters.map((filter) => <button key={filter} role="tab" aria-selected={activeFilter === filter} className={activeFilter === filter ? "selected" : ""} onClick={() => setActiveFilter(filter)}>{filter}{filter === "All shipments" && <span>{metrics.total}</span>}</button>)}
            </div>
            <div className="table-toolbar">
              <div className="search-box"><Search size={16} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search ID, customer, route or carrier..." aria-label="Search shipments" />{search && <button onClick={() => setSearch("")} aria-label="Clear search"><X size={14} /></button>}</div>
              <label className="sort-control">Sort by <select value={sortBy} onChange={(event) => setSortBy(event.target.value)}><option value="recent">Shipment ID</option><option value="progress">Progress</option></select></label>
            </div>
            {showFilters && <div className="advanced-filters"><label>Priority <select value={priority} onChange={(event) => setPriority(event.target.value)}><option>All priorities</option><option>Critical</option><option>High</option><option>Normal</option></select></label><button className="text-button" onClick={resetFilters}>Clear all</button></div>}
            <ShipmentTable shipments={visibleShipments} onSelect={setSelectedShipment} />
            <div className="table-footer"><span>Showing <strong>{visibleShipments.length}</strong> of <strong>{shipments.length}</strong> shipments</span><span>Sample data · Last refreshed just now</span></div>
          </section>
          <footer className="page-footer"><span>© 2026 RoutePilot Logistics</span><span><span className="footer-dot" /> Demo workspace · Data is illustrative</span></footer>
        </div>
      </main>

      <ShipmentDetails shipment={selectedShipment} onClose={() => setSelectedShipment(null)} onStatusChange={updateShipmentStatus} />
      {showNewNotice && <div className="toast-backdrop" onClick={() => setShowNewNotice(false)}><div className="notice-toast" onClick={(event) => event.stopPropagation()}><div className="notice-icon"><Filter size={18} /></div><div><strong>Demo feature</strong><p>Shipment creation and the operations guide are outside this exercise’s core scope. This workspace uses sample data.</p><button onClick={() => setShowNewNotice(false)}>Got it</button></div><button className="icon-button" onClick={() => setShowNewNotice(false)} aria-label="Close notice"><X size={17} /></button></div></div>}
    </div>
  );
}
