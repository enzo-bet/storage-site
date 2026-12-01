// Kinds of entries, how many of each are in the atlas, and the fields each can be grouped by
const EDU_TYPES = {
  media: { n: "Drives, tapes, cards and disks", count: 136, min: 3, person: 0, f: ["Developer", "Capacity"] },
  disc: { n: "Optical discs", count: 77, min: 3, person: 0, f: ["Developer", "Capacity"] },
  memory: { n: "Memory and chips", count: 92, min: 4, person: 0, f: ["Developer", "Part of"] },
  fs: { n: "File systems", count: 72, min: 3, person: 0, f: ["Developer", "Operating system"] },
  db: { n: "Databases", count: 66, min: 5, person: 0, f: ["Developer", "Written in", "License"] },
  cloud: { n: "Cloud storage, backup and archivers", count: 59, min: 3, person: 0, f: ["Developer", "Operating system"] },
  datacenter: { n: "Data centres", count: 24, min: 2, person: 0, f: ["Operator", "Location"] },
  archive: { n: "Web archives and digital libraries", count: 73, min: 6, person: 0, f: ["Operator", "Founded by"] },
  company: { n: "Storage makers", count: 37, min: 3, person: 0, f: ["Founded by", "Headquarters", "Products"] }
};
