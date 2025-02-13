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
  "change-password": [
    { label: "School Profile", path: "/admin/academic/settings" },
    { label: "Change password", path: "/admin/settings/change-password", isActive: true },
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
};

export const CLASS_STRUCTURE = [
  {
    label: "Creche",
    value: "creche",
  },
  {
    label: "Nursery school",
    value: "nursery",
  },
  {
    label: "Primary",
    value: "primary",
  },
  {
    label: "Junior secondary school",
    value: "junior-secondary-school",
  },
  {
    label: "Senior secondary school",
    value: "senior-secondary-school",
  },
  {
    label: "Kindergarten",
    value: "kindergarten",
  },
];

export const CLASSES: Record<string, { label: string; value: string }[]> = {
  Creche: [
    {
      label: "Creche",
      value: "creche",
    },
  ],
  nursery: [
    {
      label: "NUR 1",
      value: "nur-1",
    },
    {
      label: "NUR 2",
      value: "nur-2",
    },
  ],
  primary: [
    {
      label: "PRY 1",
      value: "pry-1",
    },
    {
      label: "PRY 2",
      value: "pry-2",
    },
    {
      label: "PRY 3",
      value: "pry-3",
    },
    {
      label: "PRY 4",
      value: "pry-4",
    },
    {
      label: "PRY 5",
      value: "pry-5",
    },
    {
      label: "PRY 6",
      value: "pry-6",
    },
  ],
  "junior-secondary-school": [
    {
      label: "JSS 1",
      value: "jss-1",
    },
    {
      label: "JSS 2",
      value: "jss-2",
    },
    {
      label: "JSS 3",
      value: "jss-3",
    },
  ],
  "senior-secondary-school": [
    {
      label: "SS 1",
      value: "ss-1",
    },
    {
      label: "SS 2",
      value: "ss-2",
    },
    {
      label: "SS 3",
      value: "ss-3",
    },
  ],
  kindergarten: [
    {
      label: "KG 1",
      value: "kg-1",
    },
    {
      label: "KG 2",
      value: "kg-2",
    },
  ],
};
