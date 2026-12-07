// Sample operational data for the exercise. No live carrier data is connected.
export const initialShipments = [
  {
    id: "SHP-2048", customer: "Northstar Retail", origin: "Pune, IN",
    destination: "Mumbai, IN", carrier: "BlueDart Freight", mode: "Road",
    status: "In transit", priority: "High", eta: "Today, 16:30",
    lastUpdate: "12 min ago", progress: 76, driver: "R. Patil",
    reference: "BD-884120", milestones: [
      { label: "Shipment booked", time: "07 Dec · 08:10", done: true },
      { label: "Picked up from warehouse", time: "07 Dec · 09:25", done: true },
      { label: "Departed Pune hub", time: "07 Dec · 11:40", done: true },
      { label: "Arrived at destination hub", time: "In progress", done: false },
      { label: "Out for delivery", time: "Pending", done: false }
    ]
  },
  {
    id: "SHP-2047", customer: "Aster Medical Supplies", origin: "Nashik, IN",
    destination: "Thane, IN", carrier: "Delhivery", mode: "Road",
    status: "Delayed", priority: "Critical", eta: "Tomorrow, 11:00",
    lastUpdate: "38 min ago", progress: 54, driver: "S. Jadhav",
    reference: "DL-220941", milestones: [
      { label: "Shipment booked", time: "06 Dec · 14:20", done: true },
      { label: "Picked up from warehouse", time: "06 Dec · 16:05", done: true },
      { label: "Departed Nashik hub", time: "07 Dec · 02:15", done: true },
      { label: "Transit exception reported", time: "07 Dec · 13:42", done: true },
      { label: "Delivery rescheduled", time: "Awaiting confirmation", done: false }
    ]
  },
  {
    id: "SHP-2046", customer: "Meridian Components", origin: "Chennai, IN",
    destination: "Bengaluru, IN", carrier: "VRL Logistics", mode: "Road",
    status: "Delivered", priority: "Normal", eta: "Delivered 10:42",
    lastUpdate: "2 hours ago", progress: 100, driver: "K. Rao",
    reference: "VR-771052", milestones: [
      { label: "Shipment booked", time: "06 Dec · 06:30", done: true },
      { label: "Picked up from warehouse", time: "06 Dec · 08:00", done: true },
      { label: "Departed Chennai hub", time: "06 Dec · 18:20", done: true },
      { label: "Arrived Bengaluru hub", time: "07 Dec · 08:15", done: true },
      { label: "Delivered to recipient", time: "07 Dec · 10:42", done: true }
    ]
  },
  {
    id: "SHP-2045", customer: "Willow Home", origin: "Ahmedabad, IN",
    destination: "Surat, IN", carrier: "TCI Express", mode: "Road",
    status: "In transit", priority: "Normal", eta: "Today, 19:15",
    lastUpdate: "25 min ago", progress: 62, driver: "M. Shah",
    reference: "TC-530881", milestones: [
      { label: "Shipment booked", time: "07 Dec · 07:10", done: true },
      { label: "Picked up from warehouse", time: "07 Dec · 08:30", done: true },
      { label: "Departed Ahmedabad hub", time: "07 Dec · 10:00", done: true },
      { label: "Arrived Surat hub", time: "In progress", done: false },
      { label: "Out for delivery", time: "Pending", done: false }
    ]
  },
  {
    id: "SHP-2044", customer: "Evergreen Foods", origin: "Indore, IN",
    destination: "Bhopal, IN", carrier: "Safexpress", mode: "Road",
    status: "At risk", priority: "High", eta: "Today, 18:00",
    lastUpdate: "51 min ago", progress: 41, driver: "A. Khan",
    reference: "SF-119305", milestones: [
      { label: "Shipment booked", time: "06 Dec · 17:00", done: true },
      { label: "Picked up from warehouse", time: "06 Dec · 19:10", done: true },
      { label: "Departed Indore hub", time: "07 Dec · 04:30", done: true },
      { label: "Route monitoring alert", time: "07 Dec · 12:05", done: true },
      { label: "Delivery confirmation", time: "Pending", done: false }
    ]
  },
  {
    id: "SHP-2043", customer: "Brightline Electronics", origin: "Mumbai, IN",
    destination: "Goa, IN", carrier: "BlueDart Freight", mode: "Air",
    status: "Booked", priority: "Normal", eta: "Tomorrow, 14:00",
    lastUpdate: "1 hour ago", progress: 12, driver: "Not assigned",
    reference: "BD-884102", milestones: [
      { label: "Shipment booked", time: "07 Dec · 14:10", done: true },
      { label: "Picked up from warehouse", time: "Pending", done: false },
      { label: "Departed origin hub", time: "Pending", done: false },
      { label: "Arrived destination hub", time: "Pending", done: false },
      { label: "Delivered", time: "Pending", done: false }
    ]
  },
  {
    id: "SHP-2042", customer: "Oak & Iron", origin: "Jaipur, IN",
    destination: "Delhi, IN", carrier: "Delhivery", mode: "Road",
    status: "Delivered", priority: "Normal", eta: "Delivered 09:18",
    lastUpdate: "3 hours ago", progress: 100, driver: "P. Meena",
    reference: "DL-220900", milestones: [
      { label: "Shipment booked", time: "06 Dec · 09:10", done: true },
      { label: "Picked up from warehouse", time: "06 Dec · 10:00", done: true },
      { label: "Departed Jaipur hub", time: "06 Dec · 16:20", done: true },
      { label: "Arrived Delhi hub", time: "07 Dec · 07:40", done: true },
      { label: "Delivered to recipient", time: "07 Dec · 09:18", done: true }
    ]
  }
];
