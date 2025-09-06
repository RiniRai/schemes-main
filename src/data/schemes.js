const schemes = [
  {
    id: 1,
    name: "Ayushman Bharat Yojana",
    bplRequired: true,
    maxIncome: 300000,
    category: "all",
  },
  {
    id: 2,
    name: "PM Jan Arogya Yojana",
    bplRequired: false,
    maxIncome: 500000,
    category: "obc",
  },
  {
    id: 3,
    name: "Rashtriya Swasthya Bima Yojana",
    bplRequired: true,
    maxIncome: 250000,
    category: "sc",
  },
  {
    id: 4,
    name: "Senior Citizen Health Insurance",
    bplRequired: false,
    maxIncome: 1000000,
    category: "all",
    minAge: 60,
  },
  {
    id: 5,
    name: "Dr. Ambedkar Health Scheme",
    bplRequired: false,
    maxIncome: 400000,
    category: "st",
  },
  {
    id: 6,
    name: "Universal Health Scheme",
    bplRequired: false,
    maxIncome: 1000000,
    category: "all",
  },
];

export default schemes;

