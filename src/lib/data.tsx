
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
