import { ScrollArea } from '@/components/ui/scroll-area';
import React from 'react';
import SliderForm from './slider-activity-form';

export default function IconViewPage() {
  return (
    <ScrollArea>
      <div className="flex-1 space-x-4 p-8">
        <SliderForm />
      </div>
    </ScrollArea>
  );
}
