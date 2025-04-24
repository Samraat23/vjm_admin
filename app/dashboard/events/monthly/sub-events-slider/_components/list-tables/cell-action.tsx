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
import { useAppDispatch } from '@/redux/hooks';
import {
  deleteMonthlySubEventSlider,
  fetchSliderSubEventList,
  IEventSubSlider
} from '@/redux/slices/events/utils/subEventSliderSlice';
import { Edit, MoreHorizontal, Trash, View } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

interface CellActionProps {
  data: IEventSubSlider;
  subEventId: any;
}

export const CellAction: React.FC<CellActionProps> = ({ data, subEventId }) => {
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const dispatch = useAppDispatch();
  const router = useRouter();

  const onConfirm = async () => {
    try {
      setLoading(true);
      // Dispatch the delete action with the slider ID
      if (data._id) {
        await dispatch(deleteMonthlySubEventSlider(data._id)).unwrap();
        await dispatch(fetchSliderSubEventList({ subEventId }));
      } else {
        console.error('Invalid ID: ID is undefined');
      }
      setOpen(false);
    } catch (error) {
      console.error('Failed to delete:', error);
    } finally {
      setLoading(false);
    }
  };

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
                `/dashboard/events/monthly/sub-events-slider/edit?id=${data._id}&subEventId=${subEventId}`
              )
            }
          >
            <Edit className="mr-2 h-4 w-4" /> Update
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setOpen(true)}>
            <Trash className="mr-2 h-4 w-4" /> Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
};
