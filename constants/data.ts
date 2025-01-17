import { IEmployee } from '@/redux/slices/employeeSlice';
import { NavItem } from '@/types';

export type User = {
  id: number;
  name: string;
  company: string;
  role: string;
  verified: boolean;
  status: string;
};
export const users: User[] = [
  {
    id: 1,
    name: 'Candice Schiner',
    company: 'Dell',
    role: 'Frontend Developer',
    verified: false,
    status: 'Active'
  },
  {
    id: 2,
    name: 'John Doe',
    company: 'TechCorp',
    role: 'Backend Developer',
    verified: true,
    status: 'Active'
  },
  {
    id: 3,
    name: 'Alice Johnson',
    company: 'WebTech',
    role: 'UI Designer',
    verified: true,
    status: 'Active'
  },
  {
    id: 4,
    name: 'David Smith',
    company: 'Innovate Inc.',
    role: 'Fullstack Developer',
    verified: false,
    status: 'Inactive'
  },
  {
    id: 5,
    name: 'Emma Wilson',
    company: 'TechGuru',
    role: 'Product Manager',
    verified: true,
    status: 'Active'
  },
  {
    id: 6,
    name: 'James Brown',
    company: 'CodeGenius',
    role: 'QA Engineer',
    verified: false,
    status: 'Active'
  },
  {
    id: 7,
    name: 'Laura White',
    company: 'SoftWorks',
    role: 'UX Designer',
    verified: true,
    status: 'Active'
  },
  {
    id: 8,
    name: 'Michael Lee',
    company: 'DevCraft',
    role: 'DevOps Engineer',
    verified: false,
    status: 'Active'
  },
  {
    id: 9,
    name: 'Olivia Green',
    company: 'WebSolutions',
    role: 'Frontend Developer',
    verified: true,
    status: 'Active'
  },
  {
    id: 10,
    name: 'Robert Taylor',
    company: 'DataTech',
    role: 'Data Analyst',
    verified: false,
    status: 'Active'
  }
];

export type Employee = IEmployee & {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  gender: string;
  date_of_birth: string; // Consider using a proper date type if possible
  street: string;
  city: string;
  state: string;
  country: string;
  zipcode: string;
  longitude?: number; // Optional field
  latitude?: number; // Optional field
  job: string;
  profile_picture?: string | null; // Profile picture can be a string (URL) or null (if no picture)
};

export type Product = {
  photo_url: string;
  name: string;
  description: string;
  created_at: string;
  price: number;
  id: number;
  category: string;
  updated_at: string;
};

export const navItems: NavItem[] = [
  {
    title: 'Dashboard',
    url: '/dashboard/overview',
    icon: 'dashboard',
    isActive: false,
    items: [] // Empty array as there are no child items for Dashboard
  },
  {
    title: 'Employee',
    url: '/dashboard/employee',
    icon: 'user',
    isActive: false,
    items: [] // No child items
  },
  {
    title: 'Department',
    url: '/dashboard/department',
    icon: 'product',
    isActive: false,
    items: [] // No child items
  },
  {
    title: 'Wallpaper',
    url: '/dashboard/wallpaper',
    icon: 'media',
    isActive: false,
    items: [] // No child items
  },
  // {
  //   title: `Modules`,
  //   url: '/dashboard/module',
  //   icon: 'page',
  //   isActive: false,
  //   items: [] // No child items
  // },
  // {
  //   title: 'Roles & Permissions',
  //   url: '#', // Placeholder as there is no direct link for the parent
  //   icon: 'billing',
  //   isActive: true,
  //   items: [
  //     {
  //       title: 'Roles',
  //       url: '/dashboard/roles',
  //       icon: 'userPen'
  //     },
  //     {
  //       title: 'Permissions',
  //       url: '/dashboard/permissions',
  //       icon: 'userPen'
  //     }
  //   ]
  // },
  {
    title: `Course`,
    url: `#`,
    icon: 'kanban',
    isActive: false,
    items: [
      {
        title: 'List',
        url: '/dashboard/courses/list',
        icon: 'userPen'
      }
    ]
  },
  {
    title: `Event`,
    url: `#`,
    icon: 'sun',
    isActive: false,
    items: [
      {
        title: 'List',
        url: '/dashboard/events',
        icon: 'userPen'
      }
    ]
  },
  {
    title: `Wisdom`,
    url: `#`,
    icon: 'moon',
    isActive: false,
    items: [
      {
        title: 'Category',
        url: '/dashboard/wisdom/category',
        icon: 'userPen'
      },
      {
        title: 'List (Wisdom)',
        url: '/dashboard/wisdom/list',
        icon: 'userPen'
      },
      {
        title: 'Podcast',
        url: '/dashboard/wisdom/podcast',
        icon: 'userPen',
        items: [
          {
            title: 'Album',
            url: '/dashboard/wisdom/podcast/album',
            icon: 'userPen'
          },
          {
            title: 'List',
            url: '/dashboard/wisdom/podcast/list',
            icon: 'userPen'
          },
          {
            title: 'Page Details',
            url: '/dashboard/wisdom/podcast/pagedetail',
            icon: 'userPen'
          }
        ]
      },
      {
        title: 'Other Pages',
        url: '/dashboard/wisdom/other',
        icon: 'userPen',
        items: [
          {
            title: 'Prayers',
            url: '/dashboard/wisdom/podcast/prayers',
            icon: 'userPen'
          },
          {
            title: 'Wisdom Page',
            url: '/dashboard/wisdom/other/wisdompage',
            icon: 'userPen'
          },
          {
            title: 'Wisdom Details Page',
            url: '/dashboard/wisdom/podcast/wisdomdetails',
            icon: 'userPen'
          },
          {
            title: 'Wisdom Category Details',
            url: '/dashboard/wisdom/podcast/categorypage',
            icon: 'userPen'
          }
        ]
      },
    ]
  },
  {
    title: 'Tags',
    url: '/dashboard/tags',
    icon: 'settings',
    isActive: false,
    items: [] // No child items
  },
];
