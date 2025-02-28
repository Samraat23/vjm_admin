// import { ScrollArea } from '@/components/ui/scroll-area'
import React from 'react';
import SubItemsForm from './items-form';

export default function SubItemsViewPage() {
  return (
    <>
      {/* <ScrollArea> */}
      <div className="flex-1 space-x-4 p-8">
        <SubItemsForm />
      </div>
      {/* </ScrollArea> */}
    </>
  );
}
