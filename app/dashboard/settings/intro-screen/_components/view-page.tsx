import { ScrollArea } from '@/components/ui/scroll-area';
import React from 'react';
import ListForm from './list-form';

export default function TagsViewPage() {
  return (
    <ScrollArea>
      <div className="flex-1 space-x-4 p-8">
        <ListForm />
      </div>
    </ScrollArea>
  );
}
