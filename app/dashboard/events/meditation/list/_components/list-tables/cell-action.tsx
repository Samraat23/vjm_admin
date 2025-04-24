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
import { IMeditationEvent } from '@/redux/slices/events/meditation/meditationEventSlice';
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
  data: IMeditationEvent;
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
                `/dashboard/events/meditation/list/edit?id=${data._id}`
              )
            }
          >
            <Edit className="mr-2 h-4 w-4" /> Update
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() =>
              router.push(
                `/dashboard/events/meditation/header?eventId=${data._id}`
              )
            }
          >
            <Settings2 className="mr-2 h-4  w-4" /> Header
          </DropdownMenuItem>

          <DropdownMenuItem
            onClick={() =>
              router.push(
                `/dashboard/events/meditation/slider?eventId=${data._id}`
              )
            }
          >
            <Settings2 className="mr-2 h-4 w-4" /> Hero Slider
          </DropdownMenuItem>

          <DropdownMenuItem
            onClick={() =>
              router.push(
                `/dashboard/events/meditation/overview?eventId=${data._id}`
              )
            }
          >
            <CalendarArrowUpIcon className="mr-2 h-4 w-4" /> Overview
          </DropdownMenuItem>

          <DropdownMenuItem
            onClick={() =>
              router.push(
                `/dashboard/events/meditation/competition?eventId=${data._id}`
              )
            }
          >
            <CalendarDays className="mr-2 h-4 w-4" /> Competition
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() =>
              router.push(
                `/dashboard/events/meditation/cultural?eventId=${data._id}`
              )
            }
          >
            <View className="mr-2 h-4 w-4" /> Cultural
          </DropdownMenuItem>

          <DropdownMenuItem
            onClick={() =>
              router.push(
                `/dashboard/events/meditation/gift-slider?eventId=${data._id}`
              )
            }
          >
            <Settings2Icon className="mr-2 h-4 w-4" /> Gift Slider
          </DropdownMenuItem>

          <DropdownMenuItem
            onClick={() =>
              router.push(
                `/dashboard/events/meditation/faq?eventId=${data._id}`
              )
            }
          >
            <FileQuestionIcon className="mr-2 h-4 w-4" /> FAQ's
          </DropdownMenuItem>

          <DropdownMenuItem
            onClick={() =>
              router.push(
                `/dashboard/events/meditation/benefits-slider?eventId=${data._id}`
              )
            }
          >
            <FileQuestionIcon className="mr-2 h-4 w-4" /> Benefits
          </DropdownMenuItem>

          <DropdownMenuItem
            onClick={() =>
              router.push(
                `/dashboard/events/meditation/testimonial?eventId=${data._id}`
              )
            }
          >
            <View className="mr-2 h-4 w-4" /> Testimonial
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() =>
              router.push(
                `/dashboard/events/meditation/section?eventId=${data._id}`
              )
            }
          >
            <FileQuestionIcon className="mr-2 h-4 w-4" /> Sections
          </DropdownMenuItem>

          <DropdownMenuItem
            onClick={() =>
              router.push(
                `/dashboard/events/meditation/gallery?eventId=${data._id}`
              )
            }
          >
            <FileQuestionIcon className="mr-2 h-4 w-4" /> Gallery
          </DropdownMenuItem>

          <DropdownMenuItem
            onClick={() =>
              router.push(
                `/dashboard/events/meditation/config?eventId=${data._id}`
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
