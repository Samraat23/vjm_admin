import React from 'react';
import WallpaperForm from './wallpaper-form';
import { ScrollArea } from '@/components/ui/scroll-area';

const WallpaperViewPage = () => {
  return (
    <ScrollArea className="h-full">
      <div className="flex-1 space-y-4 p-8">
        <WallpaperForm />
      </div>
    </ScrollArea>
  );
};

export default WallpaperViewPage;
