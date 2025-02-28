// import { ScrollArea } from '@/components/ui/scroll-area'
import React from 'react';
import MainItemsForm from './items-form';

export default function MainItemsViewPage() {
  return (
    <>
      {/* <ScrollArea> */}
      <div className="flex-1 space-x-4 p-8">
        <MainItemsForm />
      </div>
      {/* </ScrollArea> */}
    </>
  );
}
