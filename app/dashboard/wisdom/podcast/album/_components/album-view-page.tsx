// import { ScrollArea } from '@/components/ui/scroll-area'
import React from 'react'
import PodcastAlbumForm from './album-form'

export default function PodcastAlbumViewPage() {
  return (
    <>
      {/* <ScrollArea> */}
        <div className='flex-1 space-x-4 p-8'>
          <PodcastAlbumForm />
        </div>
      {/* </ScrollArea> */}
    </>

  )
}
