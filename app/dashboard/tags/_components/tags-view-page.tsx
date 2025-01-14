import { ScrollArea } from '@/components/ui/scroll-area'
import React from 'react';
import TagForm from './tags-form'

export default function TagsViewPage() {
  return (
    <ScrollArea>
      <div className='flex-1 space-x-4 p-8'>
        <TagForm />
      </div>
    </ScrollArea>

  )
}
