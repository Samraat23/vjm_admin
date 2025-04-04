import { DataTable } from '@/components/ui/table/data-table';

import { ColumnDef } from '@tanstack/react-table';
import { useAppDispatch } from '@/redux/hooks';
import { toast } from 'sonner';
import { CellAction } from './cell-action';
import { Switch } from '@/components/ui/switch';
import {
  addEditEventSocialImpactList,
  ISocialImpact,
  updateeventSocialImpactListData
} from '@/redux/slices/events/utils/eventSocialImpact';

export default function EventListTable({
  data,
  totalData,
  eventId
}: {
  data: ISocialImpact[];
  totalData: number;
  eventId: any;
}) {
  const dispatch = useAppDispatch();

  const columns: ColumnDef<ISocialImpact>[] = [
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
          try {
            dispatch(updateeventSocialImpactListData(updatedData));
            const result = await dispatch(
              addEditEventSocialImpactList(row.original._id || null)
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
