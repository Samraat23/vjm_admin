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
import { IMonthlySubEvent } from '@/redux/slices/events/monthly/monthlySubEventSlice';
import {
  CalendarArrowUpIcon,
  Edit,
  FileQuestion,
  GalleryHorizontal,
  MailOpen,
  MoreHorizontal,
  Settings2,
  Trash,
  View
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

interface CellActionProps {
  data: IMonthlySubEvent;
  eventId: any;
}

export const CellAction: React.FC<CellActionProps> = ({ data, eventId }) => {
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
              router.push(
                `/dashboard/events/monthly/sub-events-list/edit?id=${data._id}&eventId=${eventId}`
              )
            }
          >
            <Edit className="mr-2 h-4 w-4" /> Update
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() =>
              router.push(
                `/dashboard/events/monthly/sub-events-slider?subEventId=${data._id}&eventId=${eventId}`
              )
            }
          >
            <Settings2 className="mr-2 h-4 w-4" /> Slider Image's
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() =>
              router.push(
                `/dashboard/events/monthly/event-schedule?subEventId=${data._id}&eventId=${eventId}`
              )
            }
          >
            <CalendarArrowUpIcon className="mr-2 h-4 w-4" /> Schedule's
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() =>
              router.push(
                `/dashboard/events/monthly/event-speaking?subEventId=${data._id}&eventId=${eventId}`
              )
            }
          >
            <MailOpen className="mr-2 h-4 w-4" /> Who is Speaking
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() =>
              router.push(
                `/dashboard/events/monthly/sub-events-faq?subEventId=${data._id}&eventId=${eventId}`
              )
            }
          >
            <FileQuestion className="mr-2 h-4 w-4" /> FAQ
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() =>
              router.push(
                `/dashboard/events/monthly/event-sub-gallery?subEventId=${data._id}&eventId=${eventId}`
              )
            }
          >
            <GalleryHorizontal className="mr-2 h-4 w-4" /> Gallery
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
};
