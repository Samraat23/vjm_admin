import { Checkbox } from '@/components/ui/checkbox';
import { ColumnDef } from '@tanstack/react-table';
import { CellAction } from './cell-action';
import { IWallpaper } from '@/redux/slices/wallpaperSlice';

export const columns: ColumnDef<IWallpaper>[] = [
  {
    id: 'select',
    header: ({ table }) => (
      <Checkbox
        checked={table.getIsAllPageRowsSelected()}
        onCheckedChange={(value) => table.toggleAllRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false
  },
  {
    accessorKey: 'thumbnail_image',
    header: 'Thumbnail',
    cell: ({ row }) => {
      const thumbnail =
        row.original.thumbnail_image || '/placeholder-image.png'; // Fallback for missing image
      return (
        <img
          src={thumbnail}
          alt="Thumbnail"
          style={{
            width: '50px',
            height: '50px',
            objectFit: 'cover',
            borderRadius: '4px'
          }}
        />
      );
    }
  },
  {
    accessorKey: 'payment_type',
    header: 'Payment Type',
    cell: ({ row }) => row.original.payment_type || 'N/A' // Fallback for missing payment type
  },
  {
    header: 'Actions',
    id: 'actions',
    cell: ({ row }) => <CellAction data={row.original} />
  }
];
