type BreadcrumbItem = {
  label: string;
  path: string;
  isActive?: boolean;
};

export const ALT_LAYOUT_CONFIG: Record<string, BreadcrumbItem[]> = {
  "school-setup": [
    { label: "School Profile", path: "/admin/dashboard" },
    { label: "Complete School Profile", path: "/admin/dashboard/school-setup", isActive: true },
  ],
  "change-paSSword": [
    { label: "School Profile", path: "/admin/academic/settings" },
    { label: "Change paSSword", path: "/admin/settings/change-paSSword", isActive: true },
  ],
  "bank-account": [
    { label: "Bank Account", path: "/admin/academic/settings?tab=bank-account" },
    { label: "Add Bank Account", path: "/admin/settings/bank-account", isActive: true },
  ],
  "domain-configuration": [
    { label: "Domain Configuration", path: "/admin/academic/settings?tab=domain" },
    { label: "Change Domain Configuration", path: "/admin/settings/domain-configuration", isActive: true },
  ],
  "manage-fees": [
    { label: "Fees", path: "/admin/academic/settings?tab=fees" },
    { label: "Manage Fees", path: "/admin/settings/manage-fees", isActive: true },
  ],
  "manage-assessment": [
    { label: "Assessment & Grading", path: "/admin/academic/settings?tab=assessments" },
    { label: "Manage Assessment Setup", path: "/admin/settings/manage-assessment", isActive: true },
  ],
  "manage-classes": [
    { label: "Class Structure", path: "/admin/academic/settings?tab=class-structure" },
    { label: "Add or Delete Classes", path: "/admin/settings/manage-classes", isActive: true },
  ],
  "manage-profile": [
    { label: "School Profile", path: "/admin/academic/settings?tab=school-profile" },
    { label: "Manage Profile", path: "/admin/settings/manage-profile", isActive: true },
  ],

};

export const CLASS_STRUCTURE = [
  {
    label: "Creche",
    value: "CRE",
  },
  {
    label: "Nursery school",
    value: "NUR",
  },
  {
    label: "Primary",
    value: "PRY",
  },
  {
    label: "Junior secondary school",
    value: "JSS",
  },
  {
    label: "Senior secondary school",
    value: "SSS",
  },
  {
    label: "Kindergarten",
    value: "KG",
  },
];

export const CLASSES: Record<string, { label: string; value: string }[]> = {
  CRE: [
    {
      label: "Creche",
      value: "CRE",
    },
  ],
  NUR: [
    {
      label: "NUR 1",
      value: "NUR1",
    },
    {
      label: "NUR 2",
      value: "NUR2",
    },
  ],
  PRY: [
    {
      label: "PRY 1",
      value: "PRY1",
    },
    {
      label: "PRY 2",
      value: "PRY2",
    },
    {
      label: "PRY 3",
      value: "PRY3",
    },
    {
      label: "PRY 4",
      value: "PRY4",
    },
    {
      label: "PRY 5",
      value: "PRY5",
    },
    {
      label: "PRY 6",
      value: "PRY6",
    },
  ],
  JSS: [
    {
      label: "JSS 1",
      value: "JSS1",
    },
    {
      label: "JSS 2",
      value: "JSS2",
    },
    {
      label: "JSS 3",
      value: "JSS3",
    },
  ],
  SSS: [
    {
      label: "SS 1",
      value: "SS1",
    },
    {
      label: "SS 2",
      value: "SS2",
    },
    {
      label: "SS 3",
      value: "SS3",
    },
  ],
  KG: [
    {
      label: "KG 1",
      value: "KG1",
    },
    {
      label: "KG 2",
      value: "KG2",
    },
  ],
};

export const SCHOOL_SUBJECTS = [
  { name: "English Language", value: "English Language" },
  { name: "Phonics", value: "Phonics" },
  { name: "Reading & Comprehension", value: "Reading & Comprehension" },
  { name: "Spelling", value: "Spelling" },
  { name: "Handwriting", value: "Handwriting" },
  { name: "Storytelling & Rhymes", value: "Storytelling & Rhymes" },
  { name: "Poetry & Recitation", value: "Poetry & Recitation" },
  { name: "Diction & Speech Training", value: "Diction & Speech Training" },
  { name: "Mathematics", value: "Mathematics" },
  { name: "Counting & Number Recognition", value: "Counting & Number Recognition" },
  { name: "Addition & Subtraction", value: "Addition & Subtraction" },
  { name: "Patterns & Shapes", value: "Patterns & Shapes" },
  { name: "Time & Measurement", value: "Time & Measurement" },
  { name: "Basic Science", value: "Basic Science" },
  { name: "Environmental Studies", value: "Environmental Studies" },
  { name: "Health Education", value: "Health Education" },
  { name: "Social Studies", value: "Social Studies" },
  { name: "Civic Education", value: "Civic Education" },
  { name: "Christian Religious Knowledge", value: "Christian Religious Knowledge" },
  { name: "Islamic Religious Studies", value: "Islamic Religious Studies" },
  { name: "French Language", value: "French Language" },
  { name: "Yoruba Language", value: "Yoruba Language" },
  { name: "Igbo Language", value: "Igbo Language" },
  { name: "Hausa Language", value: "Hausa Language" },
  { name: "Music", value: "Music" },
  { name: "Singing & Chorus", value: "Singing & Chorus" },
  { name: "Drumming & Percussion", value: "Drumming & Percussion" },
  { name: "Cultural Dance", value: "Cultural Dance" },
  { name: "Drama & Role Play", value: "Drama & Role Play" },
  { name: "Fine Arts & Drawing", value: "Fine Arts & Drawing" },
  { name: "Coloring & Painting", value: "Coloring & Painting" },
  { name: "Crafts & Paper Works", value: "Crafts & Paper Works" },
  { name: "Physical Education", value: "Physical Education" },
  { name: "Games & Outdoor Play", value: "Games & Outdoor Play" },
  { name: "Home Economics", value: "Home Economics" },
  { name: "Personal Hygiene & Grooming", value: "Personal Hygiene & Grooming" },
  { name: "Food & Nutrition", value: "Food & Nutrition" },
  { name: "Moral Instruction & Character Development", value: "Moral Instruction & Character Development" },
  { name: "Etiquette & Social Manners", value: "Etiquette & Social Manners" },
  { name: "Computer Studies", value: "Computer Studies" },
  { name: "ICT", value: "ICT" },
  { name: "Typing Skills", value: "Typing Skills" },
  { name: "Using a Mouse & Keyboard", value: "Using a Mouse & Keyboard" },
  { name: "Introduction to Coding & Robotics", value: "Introduction to Coding & Robotics" },
  { name: "STEM Activities", value: "STEM Activities" },
  { name: "Sorting & Matching", value: "Sorting & Matching" },
  { name: "Buttoning & Zipping", value: "Buttoning & Zipping" },
  { name: "Tying Shoelaces", value: "Tying Shoelaces" },
  { name: "Pouring & Scooping", value: "Pouring & Scooping" },
  { name: "Arranging Objects & Organization Skills", value: "Arranging Objects & Organization Skills" },
  { name: "Biology", value: "Biology" },
  { name: "Further Mathematics", value: "Further Mathematics" },
  { name: "Economics", value: "Economics" },
  { name: "Literature", value: "Literature" },
  { name: "Physics", value: "Physics" },
  { name: "Chemistry", value: "Chemistry" },
  { name: "Technical Drawing", value: "Technical Drawing" },
  { name: "Geography", value: "Geography" },
  { name: "Agricultural Science", value: "Agricultural Science" },
  { name: "Government", value: "Government" },
  { name: "History", value: "History" },
  { name: "Commerce", value: "Commerce" },
  { name: "Accounting", value: "Accounting" },
  { name: "Data Processing", value: "Data Processing" },
  { name: "Animal Husbandry", value: "Animal Husbandry" },
  { name: "Auto Body Repair & Spray Painting", value: "Auto Body Repair & Spray Painting" },
  { name: "Auto Electrical Work", value: "Auto Electrical Work" },
  { name: "Auto Mechanical Work", value: "Auto Mechanical Work" },
  { name: "Auto Parts Merchandising", value: "Auto Parts Merchandising" },
  { name: "Bookkeeping", value: "Bookkeeping" },
  { name: "Block Laying", value: "Block Laying" },
  { name: "Bricklaying & Concreting", value: "Bricklaying & Concreting" },
  { name: "Carpentry & Joinery", value: "Carpentry & Joinery" },
  { name: "Catering & Craft Practice", value: "Catering & Craft Practice" },
  { name: "Clothing & Textiles", value: "Clothing & Textiles" },
  { name: "Cosmetology", value: "Cosmetology" },
  { name: "Dyeing & Bleaching", value: "Dyeing & Bleaching" },
  { name: "Electrical Installation & Maintenance", value: "Electrical Installation & Maintenance" },
  { name: "Fisheries", value: "Fisheries" },
  { name: "Furniture Making", value: "Furniture Making" },
  { name: "Garment Making", value: "Garment Making" },
  { name: "GSM Repairs & Maintenance", value: "GSM Repairs & Maintenance" },
  { name: "Leather Goods Manufacturing & Repair", value: "Leather Goods Manufacturing & Repair" },
  { name: "Machine Woodworking", value: "Machine Woodworking" },
  { name: "Marketing", value: "Marketing" },
  { name: "Metalwork", value: "Metalwork" },
  { name: "Mining", value: "Mining" },
  { name: "Office Practice", value: "Office Practice" },
  { name: "Painting & Decorating", value: "Painting & Decorating" },
  { name: "Photography", value: "Photography" },
  { name: "Plumbing & Pipe fitting", value: "Plumbing & Pipe fitting" },
  { name: "Printing Craft Practice", value: "Printing Craft Practice" },
  { name: "Radio, Television & Electrical Work", value: "Radio, Television & Electrical Work" },
  { name: "Refrigeration & Air Conditioning", value: "Refrigeration & Air Conditioning" },
  { name: "Salesmanship", value: "Salesmanship" },
  { name: "Shorthand", value: "Shorthand" },
  { name: "Store Keeping", value: "Store Keeping" },
  { name: "Tourism", value: "Tourism" },
  { name: "Upholstery", value: "Upholstery" },
  { name: "Welding & Fabrication", value: "Welding & Fabrication" },
];
