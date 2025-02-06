import { ScrollArea } from '@/components/ui/scroll-area';
import React from 'react';
import PublisherForm from './form';

export default function PublishersViewPage() {
  return (
    <ScrollArea>
      <div className="flex-1 space-x-4 p-8">
        <PublisherForm />
      </div>
    </ScrollArea>
  );
}
