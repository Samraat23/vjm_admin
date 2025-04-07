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
import {
  addEditEventSubGalleryList,
  IEventSubGallery,
  updateEventSubGalleryListData
} from '@/redux/slices/events/utils/eventSubGallerySlice';

export default function EventListTable({
  data,
  totalData,
  subEventId,
  eventId
}: {
  data: IEventSubGallery[];
  totalData: number;
  subEventId: any;
  eventId: any;
}) {
  const dispatch = useAppDispatch();
  const {
    fieldFilter,
    setFieldFilter,
    isAnyFilterActive,
    resetFilters,
    searchQuery,
    activeFilter,
    setActiveFilter,
    setPage,
    setSearchQuery
  } = useListTableFilters();

  const columns: ColumnDef<IEventSubGallery>[] = [
    // {
    //     id: 'select',
    //     header: ({ table }) => (
    //         <Checkbox
    //             checked={table.getIsAllPageRowsSelected()}
    //             onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
    //             aria-label="Select all"
    //         />
    //     ),
    //     cell: ({ row }) => (
    //         <Checkbox
    //             checked={row.getIsSelected()}
    //             onCheckedChange={(value) => row.toggleSelected(!!value)}
    //             aria-label="Select row"
    //         />
    //     ),
    //     enableSorting: false,
    //     enableHiding: false
    // },
    {
      accessorKey: 'name',
      header: 'Name',
      size: 500,
      maxSize: 700
    },
    {
      accessorKey: 'sequence',
      header: 'Sequence',
      size: 300
    },
    {
      accessorKey: 'active',
      header: 'ACTIVE',
      cell: ({ row }) => {
        const handleToggle = async (checked: boolean) => {
          const updatedData = { ...row.original, active: checked };
          console.log('The udpatedData value is:', updatedData);
          try {
            dispatch(updateEventSubGalleryListData(updatedData));
            const result = await dispatch(
              addEditEventSubGalleryList(row.original._id || null)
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
      cell: ({ row }) => (
        <CellAction data={row.original} subEventId={subEventId} />
      )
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
