'use client';
import { AlertModal } from '@/components/modal/alert-modal';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { IAnnuallyEvent } from '@/redux/slices/events/annually/utils/annuallyEventSlice';
import { IWisdom, IWisdomPodcastEpisode } from '@/redux/slices/wisdomSlice';
import { Slider } from '@radix-ui/react-slider';
import {
  CalendarArrowUpIcon,
  CalendarDays,
  Edit,
  FileQuestion,
  GalleryHorizontal,
  MailOpen,
  MonitorCog,
  MoreHorizontal,
  SeparatorVertical,
  Settings2,
  Trash,
  View
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

interface CellActionProps {
  data: IAnnuallyEvent;
}

export const CellAction: React.FC<CellActionProps> = ({ data }) => {
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const router = useRouter();

  const onConfirm = async () => {};

  return (
    <>
      <AlertModal
        isOpen={open}
        onClose={() => setOpen(false)}
        onConfirm={onConfirm}
        loading={loading}
      />
      <DropdownMenu modal={false}>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="h-8 w-8 p-0">
            <span className="sr-only">Open menu</span>
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent align="end">
          <DropdownMenuLabel>Actions</DropdownMenuLabel>
          <DropdownMenuItem
            onClick={() =>
              router.push(`/dashboard/events/annually/list/edit?id=${data._id}`)
            }
          >
            <Edit className="mr-2 h-4 w-4" /> Update
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() =>
              router.push(
                `/dashboard/events/annually/slider?eventId=${data._id}`
              )
            }
          >
            <Settings2 className="mr-2 h-4 w-4" /> Hero Slider
          </DropdownMenuItem>
          {/* <DropdownMenuItem
            onClick={() =>
              router.push(
                `/dashboard/events/annually/upcoming-program?eventId=${data._id}`
              )
            }
          >
            <CalendarArrowUpIcon className="mr-2 h-4 w-4" /> Upcoming Program
          </DropdownMenuItem> */}
          {/* <DropdownMenuItem
            onClick={() =>
              router.push(
                `/dashboard/events/annually/calendar?eventId=${data._id}`
              )
            }
          >
            <CalendarDays className="mr-2 h-4 w-4" /> Calendar
          </DropdownMenuItem> */}

          <DropdownMenuItem
            onClick={() =>
              router.push(
                `/dashboard/events/annually/sub-events-list?eventId=${data._id}`
              )
            }
          >
            <CalendarArrowUpIcon className="mr-2 h-4 w-4" /> Sub Events
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() =>
              router.push(
                `/dashboard/events/annually/common-sub-events?eventId=${data._id}`
              )
            }
          >
            <MailOpen className="mr-2 h-4 w-4" /> General & Common Events
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() =>
              router.push(`/dashboard/events/annually/faq?eventId=${data._id}`)
            }
          >
            <FileQuestion className="mr-2 h-4 w-4" /> FAQ's
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() =>
              router.push(
                `/dashboard/events/annually/testimonial?eventId=${data._id}`
              )
            }
          >
            <View className="mr-2 h-4 w-4" /> Testimonial
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() =>
              router.push(
                `/dashboard/events/annually/social-impact?eventId=${data._id}`
              )
            }
          >
            <SeparatorVertical className="mr-2 h-4 w-4" /> Social Impact
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() =>
              router.push(
                `/dashboard/events/annually/gallery?eventId=${data._id}`
              )
            }
          >
            <GalleryHorizontal className="mr-2 h-4 w-4" /> Gallery
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() =>
              router.push(
                `/dashboard/events/annually/config?eventId=${data._id}`
              )
            }
          >
            <MonitorCog className="mr-2 h-4 w-4" /> Page Detail
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
};
