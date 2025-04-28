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
import { ICustomEvent } from '@/redux/slices/events/custom/customEventSlice';
import { IWisdom, IWisdomPodcastEpisode } from '@/redux/slices/wisdomSlice';
import { Slider } from '@radix-ui/react-slider';
import {
  CalendarArrowUpIcon,
  CalendarDays,
  ChevronDown,
  Edit,
  FileQuestion,
  FileQuestionIcon,
  GalleryHorizontal,
  MailOpen,
  MonitorCog,
  MoreHorizontal,
  SeparatorVertical,
  Settings2,
  Settings2Icon,
  Trash,
  View
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

interface CellActionProps {
  data: ICustomEvent;
  eventType: string;
}

export const CellAction: React.FC<CellActionProps> = ({ data, eventType }) => {
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const router = useRouter();

  console.log('The eventType value is:', eventType);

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

        <DropdownMenuContent
          align="end"
          className="no-scrollbar max-h-72 min-w-40 overflow-y-auto"
        >
          <DropdownMenuLabel className="flex items-center justify-between">
            Actions
            <span className="text-whtie ml-2 animate-bounce font-bold">
              <ChevronDown className="h-5 w-5 " />
            </span>
          </DropdownMenuLabel>
          <DropdownMenuItem
            onClick={() =>
              router.push(
                `/dashboard/events/custom/list/edit?id=${data._id}&type=${eventType}`
              )
            }
          >
            <Edit className="mr-2 h-4 w-4" /> Update
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() =>
              router.push(`/dashboard/events/custom/header?eventId=${data._id}`)
            }
          >
            <Settings2 className="mr-2 h-4  w-4" /> Header
          </DropdownMenuItem>

          <DropdownMenuItem
            onClick={() =>
              router.push(`/dashboard/events/custom/slider?eventId=${data._id}`)
            }
          >
            <Settings2 className="mr-2 h-4 w-4" /> Hero Slider
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() =>
              router.push(
                `/dashboard/events/custom/overview?eventId=${data._id}`
              )
            }
          >
            <CalendarArrowUpIcon className="mr-2 h-4 w-4" /> Overview
          </DropdownMenuItem>

          <DropdownMenuItem
            onClick={() =>
              router.push(
                `/dashboard/events/custom/competition?eventId=${data._id}`
              )
            }
          >
            <CalendarDays className="mr-2 h-4 w-4" /> Competition
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() =>
              router.push(
                `/dashboard/events/custom/cultural?eventId=${data._id}`
              )
            }
          >
            <View className="mr-2 h-4 w-4" /> Cultural
          </DropdownMenuItem>

          <DropdownMenuItem
            onClick={() =>
              router.push(
                `/dashboard/events/custom/gift-slider?eventId=${data._id}`
              )
            }
          >
            <Settings2Icon className="mr-2 h-4 w-4" /> Gift Slider
          </DropdownMenuItem>

          <DropdownMenuItem
            onClick={() =>
              router.push(`/dashboard/events/custom/faq?eventId=${data._id}`)
            }
          >
            <FileQuestionIcon className="mr-2 h-4 w-4" /> FAQ's
          </DropdownMenuItem>

          <DropdownMenuItem
            onClick={() =>
              router.push(
                `/dashboard/events/custom/benefits-slider?eventId=${data._id}`
              )
            }
          >
            <FileQuestionIcon className="mr-2 h-4 w-4" /> Benefits
          </DropdownMenuItem>

          <DropdownMenuItem
            onClick={() =>
              router.push(
                `/dashboard/events/custom/testimonial?eventId=${data._id}`
              )
            }
          >
            <View className="mr-2 h-4 w-4" /> Testimonial
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() =>
              router.push(
                `/dashboard/events/custom/section?eventId=${data._id}`
              )
            }
          >
            <FileQuestionIcon className="mr-2 h-4 w-4" /> Sections
          </DropdownMenuItem>

          <DropdownMenuItem
            onClick={() =>
              router.push(
                `/dashboard/events/custom/gallery?eventId=${data._id}`
              )
            }
          >
            <FileQuestionIcon className="mr-2 h-4 w-4" /> Gallery
          </DropdownMenuItem>

          <DropdownMenuItem
            onClick={() =>
              router.push(`/dashboard/events/custom/config?eventId=${data._id}`)
            }
          >
            <MonitorCog className="mr-2 h-4 w-4" /> Page Detail
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
};
