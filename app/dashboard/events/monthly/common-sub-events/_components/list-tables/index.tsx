import { DataTable } from '@/components/ui/table/data-table';
import {
  addEditWisdomPodcastEpisodeList,
  IWisdomPodcastEpisode,
  updateWisdomPodcastEpisodeData
} from '@/redux/slices/wisdomSlice';
import { ColumnDef } from '@tanstack/react-table';
import { useAppDispatch } from '@/redux/hooks';
import { toast } from 'sonner';
import { CellAction } from './cell-action';
import { Switch } from '@/components/ui/switch';
import { DataTableSearch } from '@/components/ui/table/data-table-search';
import { DataTableFilterBox } from '@/components/ui/table/data-table-filter-box';
import { Button } from '@/components/ui/button';
import { DataTableResetFilter } from '@/components/ui/table/data-table-reset-filter';
import {
  FIELD_OPTIONS,
  STATUS_OPTIONS,
  useListTableFilters
} from './use-lists-table-filters';
import { IEventTestimonial } from '@/redux/slices/events/utils/eventTestimonial';
import {
  addEditCommonSubEventList,
  ICommonSubEvent,
  updateCommonSubEventListData
} from '@/redux/slices/events/utils/commonSubEventSlice';

export default function EventListTable({
  data,
  totalData,
  eventId
}: {
  data: ICommonSubEvent[];
  totalData: number;
  eventId: any;
}) {
  const dispatch = useAppDispatch();

  const columns: ColumnDef<ICommonSubEvent>[] = [
    {
      accessorKey: 'name',
      header: 'Name',
      size: 500,
      maxSize: 700
    },

    {
      accessorKey: 'active',
      header: 'ACTIVE',
      cell: ({ row }) => {
        const handleToggle = async (checked: boolean) => {
          const updatedData = { ...row.original, active: checked };
          try {
            dispatch(updateCommonSubEventListData(updatedData));
            const result = await dispatch(
              addEditCommonSubEventList(row.original._id || null)
            ).unwrap();
            toast.success('Status Updated Successfully!');
          } catch (error: any) {
            console.error('Error updating active status:', error);
            toast.error('Failed to Update Status');
          }
        };

        return (
          <Switch
            checked={row.original.active}
            onCheckedChange={handleToggle}
            aria-label="Toggle Active Status"
          />
        );
      }
    },
    {
      header: 'ACTIONS',
      id: 'actions',
      cell: ({ row }) => <CellAction data={row.original} eventId={eventId} />
    }
  ];

  return (
    <div className="space-y-4">
      <div className="w-full">
        <DataTable columns={columns} data={data} totalItems={totalData} />
      </div>
    </div>
  );
}
