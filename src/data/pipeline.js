// The pipeline is structured differently — it's an object where
// each KEY is a column name and each VALUE is an array of deal cards.
// This maps perfectly to a Kanban board.

export const PIPELINE_DATA = {
  "New Inquiry": [
    {
      id: "p1",
      leadId: 5,
      leadName: "Theodore Walsh",
      property: "Maplewood Estate",
      value: "$5.8M",
    },
    {
      id: "p7",
      leadId: 7,
      leadName: "James Callahan",
      property: "Skyline Loft Downtown",
      value: "$890K",
    },
  ],
  "Site Visit": [
    {
      id: "p2",
      leadId: 1,
      leadName: "Arjun Mehta",
      property: "Sunset Ridge Villa",
      value: "$1.25M",
    },
    {
      id: "p6",
      leadId: 6,
      leadName: "Sofia Reyes",
      property: "Pacific Pines Cottage",
      value: "$1.1M",
    },
  ],
  Negotiation: [
    {
      id: "p3",
      leadId: 2,
      leadName: "Camille Fontaine",
      property: "Harbor Point Penthouse",
      value: "$3.4M",
    },
    {
      id: "p4",
      leadId: 4,
      leadName: "Priya Nair",
      property: "Skyline Loft Downtown",
      value: "$890K",
    },
  ],
  Closed: [
    {
      id: "p5",
      leadId: 3,
      leadName: "Derek Owens",
      property: "Willow Creek Townhouse",
      value: "$620K",
    },
  ],
};

export const ACTIVITIES = [
  {
    id: 1,
    text: "Site visit scheduled for Arjun Mehta at Sunset Ridge Villa",
    time: "2h ago",
    icon: "🏠",
  },
  {
    id: 2,
    text: "New lead James Callahan via LinkedIn for Skyline Loft",
    time: "5h ago",
    icon: "👤",
  },
  {
    id: 3,
    text: "Camille Fontaine moved to Negotiation stage",
    time: "Yesterday",
    icon: "🤝",
  },
  {
    id: 4,
    text: "Deal closed with Derek Owens — Willow Creek Townhouse",
    time: "3 days ago",
    icon: "🎉",
  },
  {
    id: 5,
    text: "Pacific Pines Cottage listed by Jordan Blake",
    time: "5 days ago",
    icon: "📋",
  },
];

export default PIPELINE_DATA;
