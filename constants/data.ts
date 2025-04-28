import { useAppSelector } from '@/redux/hooks';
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
    title: 'Other Pages',
    url: '/dashboard/pages',
    icon: 'config',
    isActive: false,
    items: [
      {
        title: `Section's`,
        url: '/dashboard/pages/sections',
        icon: 'userPen',
        items: [
          {
            title: 'Meditation Common',
            url: '/dashboard/pages/sections/banner',
            icon: 'userPen'
          }
        ]
      },
      {
        title: `Term & Condition`,
        url: '/dashboard/pages/termConditions',
        icon: 'userPen'
      },
      {
        title: `Privacy & Policy`,
        url: '/dashboard/pages/privacyPolicys',
        icon: 'userPen'
      }
    ] // Empty array as there are no child items for Dashboard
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
  // {
  //   title: 'Wallpaper',
  //   url: '/dashboard/wallpaper',
  //   icon: 'media',
  //   isActive: false,
  //   items: [] // No child items
  // },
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
    title: 'Calendar',
    url: '/dashboard/calendar',
    icon: 'events',
    isActive: false,
    items: []
  },
  {
    title: `Event`,
    url: `#`,
    icon: 'sun',
    isActive: false,
    items: [
      {
        title: 'Monthly',
        url: '/dashboard/events/monthly/list',
        icon: 'events'
        // items: [
        //   {
        //     title: 'List',
        //     url: '/dashboard/events/monthly/list',
        //     icon: 'listAlbum'
        //   }
        //   // {
        //   //   title: 'Page Details',
        //   //   url: '/dashboard/events/monthly/pagedetail',
        //   //   icon: 'config'
        //   // }
        // ]
      },
      {
        title: 'Annually',
        url: '/dashboard/events/custom/list?type=annually',
        icon: 'events'
        // items: [
        //   {
        //     title: 'List',
        //     url: '/dashboard/events/annually/list',
        //     icon: 'listAlbum'
        //   }
        //   // {
        //   //   title: 'Page Details',
        //   //   url: '/dashboard/wisdom/podcast/pagedetail',
        //   //   icon: 'config'
        //   // }
        // ]
      },
      {
        title: 'Special',
        url: '/dashboard/events/custom/list?type=special',
        icon: 'events'
        // items: [
        //   {
        //     title: 'List',
        //     url: '/dashboard/events/special/list',
        //     icon: 'listAlbum'
        //   }
        //   // {
        //   //   title: 'Page Details',
        //   //   url: '/dashboard/wisdom/podcast/pagedetail',
        //   //   icon: 'config'
        //   // }
        // ]
      },
      {
        title: 'Meditation',
        url: '/dashboard/events/custom/list?type=meditation',
        icon: 'events'
        // items: [
        //   {
        //     title: 'List',
        //     url: '/dashboard/wisdom/podcast/list',
        //     icon: 'listAlbum'
        //   }
        //   // {
        //   //   title: 'Page Details',
        //   //   url: '/dashboard/wisdom/podcast/pagedetail',
        //   //   icon: 'config'
        //   // }
        // ]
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
        icon: 'category'
      },
      {
        title: 'List (Wisdom)',
        url: '/dashboard/wisdom/list',
        icon: 'list'
      },
      {
        title: "Youtube Short's",
        url: '/dashboard/wisdom/youtubeShorts',
        icon: 'youtube'
      },
      {
        title: 'Podcast',
        url: '/dashboard/wisdom/podcast',
        icon: 'podcast',
        items: [
          {
            title: 'Album',
            url: '/dashboard/wisdom/podcast/album',
            icon: 'album'
          },
          {
            title: 'List',
            url: '/dashboard/wisdom/podcast/list',
            icon: 'listAlbum'
          },
          {
            title: 'Page Details',
            url: '/dashboard/wisdom/podcast/pagedetail',
            icon: 'config'
          }
        ]
      },
      {
        title: 'Other Pages',
        url: '/dashboard/wisdom/other',
        icon: 'pages',
        items: [
          {
            title: 'Prayers',
            url: '/dashboard/wisdom/other/prayerpage',
            icon: 'config'
          },
          {
            title: 'Wisdom Page',
            url: '/dashboard/wisdom/other/wisdompage',
            icon: 'config'
          },
          {
            title: 'Wisdom Details Page',
            url: '/dashboard/wisdom/other/wisdomdetails',
            icon: 'config'
          },
          {
            title: 'Wisdom Category Details',
            url: '/dashboard/wisdom/other/categorypage',
            icon: 'config'
          }
        ]
      }
    ]
  },
  {
    title: 'Publication',
    url: '/dashboard/Publication',
    icon: 'published',
    isActive: false,
    items: [
      {
        title: 'Books',
        url: '/dashboard/publication/books',
        icon: 'book',
        items: [
          {
            title: 'Category',
            url: '/dashboard/publication/books/category',
            icon: 'category'
          },
          {
            title: 'Publisher',
            url: '/dashboard/publication/books/publisher',
            icon: 'publishing'
          },
          {
            title: 'Author',
            url: '/dashboard/publication/books/author',
            icon: 'userPen'
          },
          {
            title: 'Book List',
            url: '/dashboard/publication/books/list',
            icon: 'bookList'
          },
          {
            title: 'List FAQ',
            url: '/dashboard/publication/books/faq',
            icon: 'faq'
          },
          {
            title: 'E-Book Page Details',
            url: '/dashboard/publication/books/e-book',
            icon: 'ebook'
          },
          {
            title: 'Spiritual Page Details',
            url: '/dashboard/publication/books/spiritual',
            icon: 'sprout'
          }
        ]
      },
      {
        title: 'Jeevan Sanchetna',
        url: '/dashboard/publication/jeevan-sanchetna',
        icon: 'awareness',
        items: [
          {
            title: 'Magazine List',
            url: '/dashboard/publication/jeevan-sanchetna/list',
            icon: 'newspaper'
          }
        ]
      },
      {
        title: 'ENews Letter',
        url: '/dashboard/publication/enews',
        icon: 'newspaper',
        items: [
          {
            title: 'List',
            url: '/dashboard/publication/enews/list',
            icon: 'list'
          }
        ]
      },
      {
        title: 'Other Pages',
        url: '/dashboard/publication/other',
        icon: 'pages',
        items: [
          {
            title: 'Publication',
            url: '/dashboard/publication/other/publicationpage',
            icon: 'config'
          },
          {
            title: 'News Letter',
            url: '/dashboard/publication/other/newsletter',
            icon: 'config'
          },
          {
            title: 'Jeevan Sanchetna',
            url: '/dashboard/publication/other/jeevansanchetna',
            icon: 'config'
          }
        ]
      }
    ]
  },
  {
    title: 'News',
    url: '/dashboard/news',
    icon: 'newspaper',
    isActive: false,
    items: [
      {
        title: 'Press Release',
        url: '/dashboard/news/pressRelease',
        icon: 'stories',
        items: []
      },
      {
        title: 'Featured Stories',
        url: '/dashboard/news/featuredStories',
        icon: 'stories',
        items: []
      },
      {
        title: 'Other Pages',
        url: '/dashboard/news/others',
        icon: 'stories',
        items: [
          {
            title: 'Featured Stories',
            url: '/dashboard/news/others/featuredStories',
            icon: 'settings'
          },
          {
            title: 'Press Release',
            url: '/dashboard/news/others/pressRelease',
            icon: 'settings'
          },
          {
            title: 'Media',
            url: '/dashboard/news/others/media',
            icon: 'settings'
          },
          {
            title: 'Collaborative Program',
            url: '/dashboard/news/others/collaborative',
            icon: 'settings'
          },
          {
            title: 'Interviews',
            url: '/dashboard/news/others/interview',
            icon: 'settings'
          }
        ]
      }
    ]
  },
  {
    title: `Yugrishi Pooja Center`,
    url: `#`,
    icon: 'moon',
    isActive: false,
    items: [
      {
        title: 'Category',
        url: '/dashboard/pooja/category',
        icon: 'category'
      },
      {
        title: 'Items',
        url: '/dashboard/pooja/items',
        icon: 'items',
        items: [
          {
            title: 'Main',
            url: '/dashboard/pooja/items/main',
            icon: 'main'
          },
          {
            title: 'Sub',
            url: '/dashboard/pooja/items/sub',
            icon: 'sub'
          }
        ]
      },
      {
        title: 'List (Pooja)',
        url: '/dashboard/pooja/list',
        icon: 'list'
      },
      {
        title: 'Events',
        url: '/dashboard/pooja/events',
        icon: 'events'
      },
      {
        title: 'Purnima List',
        url: '/dashboard/pooja/purnima',
        icon: 'moon'
      },
      {
        title: "FAQ's",
        url: '/dashboard/pooja/faqs',
        icon: 'faq'
      },
      {
        title: "Slider's",
        url: '/dashboard/pooja/slider',
        icon: 'sliders',
        items: [
          {
            title: 'Hero Slider',
            url: '/dashboard/pooja/slider/hero',
            icon: 'pizza'
          },
          {
            title: 'Icons Slider',
            url: '/dashboard/pooja/slider/icon',
            icon: 'iconSlider'
          },
          {
            title: 'Activity Slider',
            url: '/dashboard/pooja/slider/activity',
            icon: 'activitySlider'
          }
        ]
      },
      {
        title: 'Other Pages',
        url: '/dashboard/pooja/other',
        icon: 'pages',
        items: [
          {
            title: 'Main Page',
            url: '/dashboard/pooja/other/main',
            icon: 'config'
          },
          // {
          //   title: 'Detail Page',
          //   url: '/dashboard/pooja/other/detail',
          //   icon: 'config'
          // },
          {
            title: 'List Page',
            url: '/dashboard/pooja/other/list',
            icon: 'config'
          }
        ]
      }
    ]
  },
  {
    title: `Authentication`,
    url: `#`,
    icon: 'KeyRound',
    isActive: false,
    items: [
      {
        title: 'Login',
        url: '/dashboard/authentication/login',
        icon: 'category'
      },
      {
        title: 'Register',
        url: '/dashboard/authentication/register',
        icon: 'category'
      },
      {
        title: 'OTP',
        url: '/dashboard/authentication/otp',
        icon: 'category'
      },
      {
        title: 'Forgot-Password',
        url: '/dashboard/authentication/forgot-password',
        icon: 'category'
      },
      {
        title: 'Reset-Password',
        url: '/dashboard/authentication/reset-password',
        icon: 'category'
      }
    ]
  },
  {
    title: 'Tags',
    url: '/dashboard/tags',
    icon: 'tags',
    isActive: false,
    items: [] // No child items
  },
  {
    title: 'Setting',
    url: '/dashboard/settings',
    icon: 'settings',
    isActive: false,
    items: [
      {
        title: 'General',
        url: '/dashboard/settings/general',
        icon: 'settings'
      },
      {
        title: 'Intro Screen',
        url: '/dashboard/settings/intro-screen',
        icon: 'settings'
      }
    ]
  }
];
