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
  addEditPoojaList,
  IPoojaList,
  updatePoojaListData
} from '@/redux/slices/yugrishi_pooja_center/poojaListSlice';
import {
  addEditPoojaEventList,
  IPoojaEvent,
  updatePoojaEventListData
} from '@/redux/slices/yugrishi_pooja_center/eventSlice';
import moment from 'moment';

export default function PoojaEventListTable({
  data,
  totalData,
  handleSearch
}: {
  data: IPoojaEvent[];
  totalData: number;
  handleSearch: any;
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

  const columns: ColumnDef<IPoojaEvent>[] = [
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
      accessorKey: 'sequence',
      header: 'SEQUENCE',
      size: 300
    },
    {
      accessorKey: 'pooja.title',
      header: 'POOJA'
    },
    {
      accessorKey: 'dateTime',
      header: 'DATE & TIME',
      cell: ({ row }) => {
        console.log('the row value is:', row?.original?.dateTime);
        return <>{moment(row.original.dateTime).format('YYYY-MM-DDTHH:mm')}</>;
      }
    },
    // {
    //     accessorKey: 'shortDescription',
    //     header: 'Short Description',
    //     size: 300
    // },
    {
      accessorKey: 'active',
      header: 'ACTIVE',
      cell: ({ row }) => {
        const handleToggle = async (checked: boolean) => {
          const updatedData = { ...row.original, active: checked };
          try {
            dispatch(updatePoojaEventListData(updatedData));
            const result = await dispatch(
              addEditPoojaEventList(row.original._id || null)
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
      <div className="flex flex-wrap items-center gap-4">
        <DataTableSearch
          searchKey="name"
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          setPage={setPage}
        />
        <DataTableFilterBox
          filterKey="field"
          title="Filter By Field"
          options={FIELD_OPTIONS}
          setFilterValue={setFieldFilter}
          filterValue={fieldFilter}
        />
        <DataTableFilterBox
          filterKey="status"
          title="Filter By Status"
          options={STATUS_OPTIONS}
          setFilterValue={setActiveFilter}
          filterValue={activeFilter}
        />
        <Button variant="default" onClick={handleSearch}>
          Search
        </Button>
        <DataTableResetFilter
          isFilterActive={isAnyFilterActive}
          onReset={resetFilters}
        />
      </div>
      <div className="w-full">
        <DataTable columns={columns} data={data} totalItems={totalData} />
      </div>
    </div>
  );
}
