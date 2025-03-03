'use client';
import { DataTable } from '@/components/ui/table/data-table';
import {
  addEditWisdomPodcastEpisodeList,
  IWisdomPodcastEpisode,
  updateWisdomPodcastEpisodeData
} from '@/redux/slices/wisdomSlice';
import { ColumnDef } from '@tanstack/react-table';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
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
  addEditPoojaList,
  fetchSinglePoojaList,
  IPoojaList,
  updatePoojaListData
} from '@/redux/slices/yugrishi_pooja_center/poojaListSlice';
import { useSearchParams } from 'next/navigation';
import { useEffect } from 'react';

export default function PoojaListFAQ({
  data,
  totalData,
  handleSearch
}: {
  data: IPoojaList[];
  totalData: number;
  handleSearch: any;
}) {
  const dispatch = useAppDispatch();

  const columns: ColumnDef<IPoojaList>[] = [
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
      accessorKey: 'title',
      header: 'Title',
      size: 500,
      maxSize: 700
    },
    {
      accessorKey: 'slug',
      header: 'Slug',
      size: 300
    },
    // {
    //     accessorKey: 'shortDescription',
    //     header: 'Short Description',
    //     size: 300
    // },
    {
      accessorKey: 'metaTitle',
      header: 'Meta Title'
    },
    {
      accessorKey: 'metaDescription',
      header: 'Meta Description'
    },
    {
      accessorKey: 'active',
      header: 'ACTIVE',
      cell: ({ row }) => {
        const handleToggle = async (checked: boolean) => {
          const updatedData = { ...row.original, active: checked };
          try {
            dispatch(updatePoojaListData(updatedData));
            const result = await dispatch(
              addEditPoojaList(row.original._id || null)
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
      cell: ({ row }) => <CellAction data={row.original} />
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
