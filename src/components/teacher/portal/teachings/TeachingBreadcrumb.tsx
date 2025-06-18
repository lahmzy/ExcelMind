import React from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  path: string;
  isActive?: boolean;
}

interface TeachingBreadcrumbProps {
  items: BreadcrumbItem[];
}

/**
 * Breadcrumb navigation component for teaching sections
 */
const TeachingBreadcrumb: React.FC<TeachingBreadcrumbProps> = ({ items }) => {
  return (
    <div className="flex items-center gap-2 py-2">
      {items.map((item, index) => (
        <React.Fragment key={item.path}>
          {index > 0 && <ChevronRight className="h-4 w-4 text-gray-400" />}
          
          {item.isActive ? (
            <span className="text-gray-900">{item.label}</span>
          ) : (
            <Link 
              href={item.path} 
              className="text-gray-500 hover:text-gray-700 transition-colors"
            >
              {item.label}
            </Link>
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

export default TeachingBreadcrumb;
