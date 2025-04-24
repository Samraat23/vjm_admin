'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle
} from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Form } from '@/components/ui/form';
import { Loader2 } from 'lucide-react';
import PageContainer from '@/components/layout/page-container';
import design1 from '../utils/design1.jpg';
import design2 from '../utils/design 2.png';
import design3 from '../utils/design 3.png';
import design4 from '../utils/design4.png';
import design5 from '../utils/design5.jpg';
import design6 from '../utils/design6.jpg';
import design7 from '../utils/design7.jpg';
import design8 from '../utils/design8.jpg';
import design9 from '../utils/design9.jpg';
import design10 from '../utils/design10.jpg';
import design11 from '../utils/design11.jpg';
import design12 from '../utils/design12.jpg';
import design13 from '../utils/design13.jpg';
import design14 from '../utils/design14.jpg';
import design15 from '../utils/design15.jpg';
import design16 from '../utils/design16.jpg';
import design17 from '../utils/design17.jpg';
import design18 from '../utils/design18.jpg';
import design19 from '../utils/design19.jpg';
import design20 from '../utils/design20.jpg';
import design21 from '../utils/design21.jpg';
import design22 from '../utils/design22.jpg';
import design23 from '../utils/design23.jpg';
import design24 from '../utils/design24.jpg';
import design25 from '../utils/design25.jpg';
import design26 from '../utils/design26.jpg';
import design27 from '../utils/design27.jpg';
import design28 from '../utils/design28.jpg';
import design29 from '../utils/design29.jpg';
import design30 from '../utils/design30.jpg';
import design31 from '../utils/design31.jpg';
import design32 from '../utils/design32.jpg';
import design33 from '../utils/design33.jpg';
import design34 from '../utils/Design34.jpeg';
import design35 from '../utils/Design35.jpeg';
import design36 from '../utils/design36.png';
import design37 from '../utils/design37.png';
import design38 from '../utils/design38.png';
import design39 from '../utils/design39.png';
import heading1 from '../utils/heading1.jpg';
import heading2 from '../utils/heading2.jpg';
import heading3 from '../utils/heading3.jpg';
import heading4 from '../utils/heading4.png';
import heading5 from '../utils/heading5.png';
import faq1 from '../utils/faq1.jpg';
import faq2 from '../utils/faq2.jpg';
import faq3 from '../utils/faq3.png';
import hero1 from '../utils/hero1.png';
import donation from '../utils/donation.jpg';
import overview from '../utils/overview.png';

import { toast } from 'sonner';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { useForm } from 'react-hook-form';

import Design1 from './others/Design1';
import Design2 from './others/Design2';
import Design3 from './others/Design3';
import Design4 from './others/Design4';
import Design5 from './others/Design5';
import Design6 from './others/Design6';
import Design7 from './others/Design7';
import Design8 from './others/Design8';
import Design9 from './others/Design9';
import Design10 from './others/Design10';
import Design11 from './others/Design11';
import Design12 from './others/Design12';
import Design13 from './others/Design13';
import Design14 from './others/Design14';
import Design15 from './others/Design15';
import Design16 from './others/Design16';
import Design17 from './others/Design17';
import Design18 from './others/Design18';
import Design19 from './others/Design19';
import Design20 from './others/Design20';
import Design21 from './others/Design21';
import Design22 from './others/Design22';
import Design23 from './others/Design23';
import Design24 from './others/Design24';
import Design25 from './others/Design25';
import Design26 from './others/Design26';
import Design27 from './others/Design27';
import Design28 from './others/Design28';
import Design29 from './others/Design29';
import Design30 from './others/Design30';
import Design31 from './others/Design31';

import Heading1 from './others/Heading/Heading1';
import Heading2 from './others/Heading/Heading2';
import Heading3 from './others/Heading/Heading3';
import Heading4 from './others/Heading/Heading4';
import Faq1 from './others/Faq/FaqDesign1';
import Faq2 from './others/Faq/Faq2';
import Overview from './others/Overview/Overview';
import Donation from './others/Donation/Donation';

import { useRouter, useSearchParams } from 'next/navigation';
import Design32 from './others/Design32';
import Design33 from './others/Design33';
import Design34 from './others/Design34';
import Design35 from './others/Design35';
import Hero1 from './others/Hero1';
import Design36 from './others/Design36';
import Design37 from './others/Design37';
import Design38 from './others/Design38';
import Design39 from './others/Design39';
import Heading5 from './others/Heading/Heading5';
import Faq3 from './others/Faq/Faq3';
import {
  addEditMeditationSection,
  fetchSingleMeditationSection,
  IMeditationSection,
  updateMeditationSectionData
} from '@/redux/slices/events/meditation/utils/sectionEventSlice';
import {
  addEditMeditationEventList,
  fetchSingleMeditationEventList
} from '@/redux/slices/events/meditation/meditationEventSlice';

type DesignOption = {
  id: string;
  src: any;
};

const designOptions: DesignOption[] = [
  { id: 'hero1', src: hero1 },
  { id: 'design1', src: design1 },
  { id: 'design2', src: design2 },
  { id: 'design3', src: design3 },
  { id: 'design4', src: design4 },
  { id: 'design5', src: design5 },
  { id: 'design6', src: design6 },
  { id: 'design7', src: design7 },
  { id: 'design8', src: design8 },
  { id: 'design9', src: design9 },
  { id: 'design10', src: design10 },
  { id: 'design11', src: design11 },
  { id: 'design12', src: design12 },
  { id: 'design13', src: design13 },
  { id: 'design14', src: design14 },
  { id: 'design15', src: design15 },
  { id: 'design16', src: design16 },
  { id: 'design17', src: design17 },
  { id: 'design18', src: design18 },
  { id: 'design19', src: design19 },
  { id: 'design20', src: design20 },
  { id: 'design21', src: design21 },
  { id: 'design22', src: design22 },
  { id: 'design23', src: design23 },
  { id: 'design24', src: design24 },
  { id: 'design25', src: design25 },
  { id: 'design26', src: design26 },
  { id: 'design27', src: design27 },
  { id: 'design28', src: design28 },
  { id: 'design29', src: design29 },
  { id: 'design30', src: design30 },
  { id: 'design31', src: design31 },
  { id: 'design32', src: design32 },
  { id: 'design33', src: design33 },
  { id: 'design34', src: design34 },
  { id: 'design35', src: design35 },
  { id: 'design36', src: design36 },
  { id: 'design37', src: design37 },
  { id: 'design38', src: design38 },
  { id: 'design39', src: design39 },
  { id: 'heading1', src: heading1 },
  { id: 'heading2', src: heading2 },
  { id: 'heading3', src: heading3 },
  { id: 'heading4', src: heading4 },
  { id: 'heading5', src: heading5 },

  { id: 'faq1', src: faq1 },
  { id: 'faq2', src: faq2 },
  { id: 'faq3', src: faq3 },
  { id: 'donation', src: donation },
  { id: 'overview', src: overview }
];

const defaultDesignState = {
  hero1: true,
  design1: false,
  design2: false,
  design3: false,
  design4: false,
  design5: false,
  design6: false,
  design7: false,
  design8: false,
  design9: false,
  design10: false,
  design11: false,
  design12: false,
  design13: false,
  design14: false,
  design15: false,
  design16: false,
  design17: false,
  design18: false,
  design19: false,
  design20: false,
  design21: false,
  design22: false,
  design23: false,
  design24: false,
  design25: false,
  design26: false,
  design27: false,
  design28: false,
  design29: false,
  design30: false,
  design31: false,
  design32: false,
  design33: false,
  design34: false,
  design35: false,
  design36: false,
  design37: false,
  design38: false,
  design39: false,
  heading1: false,
  heading2: false,
  heading3: false,
  heading4: false,
  heading5: false,
  faq1: false,
  faq2: false,
  faq3: false,
  donation: false,
  overview: false
};

const ListForm = () => {
  const searchParams = useSearchParams();
  const entityId = searchParams.get('id');
  const eventId = searchParams.get('eventId');
  const [designState, setDesignState] = useState<{ [key: string]: boolean }>(
    defaultDesignState
  );
  const dispatch = useAppDispatch();
  const router = useRouter();
  const [showForm, setShowForm] = useState(true);
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  // Scroll state and ID for the scrollable container
  const [scrollPosition, setScrollPosition] = useState(0);
  const scrollAmount = 300; // Amount to scroll each time
  const scrollContainerId = 'design-options-container';

  const {
    singleMeditationSection: { data: cData, addEditLoading }
  } = useAppSelector((state) => state.meditationSections);

  const [overviewList, setOverviewList] = useState([
    {
      title: { en: '', hi: '' },
      description: { en: '', hi: '' }
    }
  ]);

  const form = useForm([]);

  // Scroll functions
  const scrollLeft = (): void => {
    const container = document.getElementById(scrollContainerId);
    if (container) {
      const newPosition = Math.max(0, scrollPosition - scrollAmount);
      container.scrollTo({ left: newPosition, behavior: 'smooth' });
      setScrollPosition(newPosition);
    }
  };

  const scrollRight = (): void => {
    const container = document.getElementById(scrollContainerId);
    if (container) {
      const maxScroll = container.scrollWidth - container.clientWidth;
      const newPosition = Math.min(maxScroll, scrollPosition + scrollAmount);
      container.scrollTo({ left: newPosition, behavior: 'smooth' });
      setScrollPosition(newPosition);
    }
  };

  const handleDesignSelect = (id: string) => {
    const updatedState = Object.fromEntries(
      Object.keys(designState).map((key) => [key, key === id])
    );
    setDesignState(updatedState);
    setShowForm(true);
    dispatch(
      updateMeditationSectionData({
        ['designState']: updatedState,
        name: '',
        sequence: '',
        scrollCSSId: ''
      })
    );
  };

  React.useEffect(() => {
    // If the Redux state is empty, initialize it with the local state
    if (!(cData as IMeditationSection)?.designState) {
      dispatch(updateMeditationSectionData({ designState: designState }));
    }
  }, [(cData as IMeditationSection)?.designState, dispatch, designState]);

  React.useEffect(() => {
    if (entityId) {
      dispatch(fetchSingleMeditationSection(entityId));
    }
  }, [entityId]);

  const selectedDesign = Object.keys(designState).find(
    (key) => designState[key]
  );

  const handleInputChange = (e: any) => {
    const { name, value, type, files, checked } = e.target;
    dispatch(
      updateMeditationSectionData({
        [name]:
          type === 'file'
            ? files[0]
            : type === 'checkbox'
            ? checked
            : type === 'number'
            ? Number(value)
            : value
      })
    );
  };

  console.log('The cData value is in Main Meditation Page:', cData);
  // Add scroll event listener to keep track of scroll position
  React.useEffect(() => {
    const container = document.getElementById(scrollContainerId);
    if (container) {
      const handleScroll = () => {
        setScrollPosition(container.scrollLeft);
      };

      container.addEventListener('scroll', handleScroll);
      return () => container.removeEventListener('scroll', handleScroll);
    }
  }, []);

  React.useEffect(() => {
    if (eventId) {
      dispatch(
        updateMeditationSectionData({
          eventId: eventId
        })
      );
    }
  }, [eventId]);

  React.useEffect(() => {
    if (cData?.designState) {
      setDesignState(cData.designState);
    }
  }, [cData?.designState]);

  // Updated effect for scrolling to selected design
  React.useEffect(() => {
    const selectedKey = Object.keys(designState).find(
      (key) => designState[key]
    );
    if (selectedKey) {
      const container = document.getElementById(scrollContainerId);
      const designElement = document.querySelector(
        `[data-design-id="${selectedKey}"]`
      );

      if (container && designElement) {
        // Wait a moment for layout to stabilize
        setTimeout(() => {
          // Calculate the position to center the element
          const containerRect = container.getBoundingClientRect();
          const elementRect = (
            designElement as Element
          ).getBoundingClientRect();

          const centerPosition =
            elementRect.left +
            elementRect.width / 2 -
            (containerRect.left + containerRect.width / 2);

          // Scroll to center the element
          const newScrollPosition = container.scrollLeft + centerPosition;
          container.scrollTo({ left: newScrollPosition, behavior: 'smooth' });
          setScrollPosition(newScrollPosition);
        }, 100);
      }
    }
  }, [designState]);

  const handleSubmit = () => {
    try {
      console.log('The Handle Submit Button is Called');
      dispatch(addEditMeditationSection(entityId || null)).then(
        (response: any) => {
          if (!response?.error) {
            router.push(
              `/dashboard/events/meditation/section?eventId=${eventId}`
            );
            toast.success(response?.payload?.message);
          } else {
            toast.error(response.payload);
          }
        }
      );
    } catch (error: any) {
      toast.error('Something Went Wrong');
    }
  };

  const addOverviewItem = () => {
    setOverviewList([
      ...overviewList,
      { title: { en: '', hi: '' }, description: { en: '', hi: '' } }
    ]);
  };

  const removeOverviewItem = (index: number) => {
    const updated = [...overviewList];
    updated.splice(index, 1);
    setOverviewList(updated);
  };

  const handleOverviewChange = (
    index: number,
    field: 'title' | 'description',
    lang: 'en' | 'hi',
    value: string
  ) => {
    const updated = [...overviewList];
    updated[index][field][lang] = value;
    setOverviewList(updated);
  };

  const [items, setItems] = useState<
    {
      logoImage: File | null;
      title: { en: string; hi: string };
      description: { en: string; hi: string };
    }[]
  >([
    {
      logoImage: null,
      title: { en: '', hi: '' },
      description: { en: '', hi: '' }
    }
  ]);

  const handleItemsInputChange = (
    index: number,
    lang: 'en' | 'hi',
    field: 'title' | 'description',
    value: string
  ) => {
    const updatedItems = [...items];
    updatedItems[index][field][lang as 'en' | 'hi'] = value;
    setItems(updatedItems);
  };

  const handleFileChange = (index: number, file: File) => {
    const updatedItems = [...items];
    updatedItems[index].logoImage = file;
    setItems(updatedItems);
  };

  return (
    <PageContainer scrollable>
      <div className="mx-auto mb-16 w-full">
        <Card className="">
          <CardHeader>
            <CardTitle className="text-left text-2xl font-bold">
              SECTION PAGE
            </CardTitle>
          </CardHeader>
          <CardContent className="mx-auto max-w-4xl ">
            <div className="w-full">
              <h3 className="mb-4 text-lg font-medium">
                Select a Design Template:
              </h3>

              <div className="relative">
                {/* Left scroll button - centered vertically */}
                <button
                  className="absolute -left-4 top-1/3 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-md hover:bg-gray-100"
                  onClick={scrollLeft}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m15 18-6-6 6-6" />
                  </svg>
                </button>

                {/* Scrollable container with hidden scrollbar */}
                <div
                  id={scrollContainerId}
                  className="flex overflow-x-auto pb-4"
                  style={{
                    scrollBehavior: 'smooth',
                    msOverflowStyle: 'none' /* IE and Edge */,
                    scrollbarWidth: 'none' /* Firefox */
                  }}
                >
                  {/* Hide scrollbar for Chrome, Safari and Opera */}
                  <style jsx>{`
                    div::-webkit-scrollbar {
                      display: none;
                    }
                  `}</style>

                  <RadioGroup
                    value={selectedDesign}
                    onValueChange={handleDesignSelect}
                    className="flex gap-4 px-2"
                  >
                    {designOptions.map((design: any) => (
                      <div
                        key={design.id}
                        data-design-id={design.id}
                        className="flex w-64 shrink-0 flex-col items-center"
                      >
                        <div
                          className={`relative aspect-video w-full cursor-pointer overflow-hidden rounded-md border-2 ${
                            designState[design.id]
                              ? 'border-primary'
                              : 'border-gray-200'
                          }`}
                          onClick={() => handleDesignSelect(design.id)}
                        >
                          <img
                            src={design?.src?.src}
                            alt={`Design ${design.id}`}
                            className="h-full w-full object-cover"
                            onClick={(e: any) => {
                              e.stopPropagation();
                              setPreviewImage(design?.src?.src);
                            }}
                          />
                        </div>
                        <div className="my-5 flex items-center gap-2">
                          <RadioGroupItem value={design.id} id={design.id} />
                          <label htmlFor={design.id} className="cursor-pointer">
                            {design.id.includes('design')
                              ? `Design ${design.id.replace('design', '')}`
                              : design.id.includes('heading')
                              ? `Heading ${design.id.replace('heading', '')}`
                              : design.id.charAt(0).toUpperCase() +
                                design.id.slice(1)}
                          </label>
                        </div>
                      </div>
                    ))}
                  </RadioGroup>
                </div>

                {/* Right scroll button - centered vertically */}
                <button
                  className="absolute -right-4 top-1/3 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-md hover:bg-gray-100"
                  onClick={scrollRight}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </button>
              </div>
            </div>

            {showForm && (
              <Form {...form}>
                <>
                  {designState?.hero1 && (
                    <Hero1
                      cData={cData}
                      handleInputChange={handleInputChange}
                    />
                  )}
                  {designState?.design1 && (
                    <Design1
                      cData={cData}
                      handleInputChange={handleInputChange}
                    />
                  )}
                  {designState?.design2 && (
                    <Design2
                      cData={cData}
                      handleInputChange={handleInputChange}
                    />
                  )}
                  {designState?.design3 && (
                    <Design3
                      cData={cData}
                      handleInputChange={handleInputChange}
                    />
                  )}
                  {designState?.design4 && (
                    <Design4
                      cData={cData}
                      handleInputChange={handleInputChange}
                    />
                  )}
                  {designState?.design5 && (
                    <Design5
                      cData={cData}
                      handleInputChange={handleInputChange}
                    />
                  )}
                  {designState?.design6 && (
                    <Design6
                      cData={cData}
                      handleInputChange={handleInputChange}
                    />
                  )}
                  {designState?.design7 && (
                    <Design7
                      cData={cData}
                      handleInputChange={handleInputChange}
                    />
                  )}
                  {designState?.design8 && (
                    <Design8
                      cData={cData}
                      handleInputChange={handleInputChange}
                    />
                  )}
                  {designState?.design9 && (
                    <Design9
                      cData={cData}
                      handleInputChange={handleInputChange}
                    />
                  )}
                  {designState?.design10 && (
                    <Design10
                      cData={cData}
                      handleInputChange={handleInputChange}
                    />
                  )}
                  {designState?.design11 && (
                    <Design11
                      cData={cData}
                      handleInputChange={handleInputChange}
                    />
                  )}
                  {designState?.design12 && (
                    <Design12
                      cData={cData}
                      handleInputChange={handleInputChange}
                    />
                  )}
                  {designState?.design13 && (
                    <Design13
                      cData={cData}
                      handleInputChange={handleInputChange}
                    />
                  )}
                  {designState?.design14 && (
                    <Design14
                      cData={cData}
                      handleInputChange={handleInputChange}
                    />
                  )}
                  {designState?.design15 && (
                    <Design15
                      cData={cData}
                      handleInputChange={handleInputChange}
                    />
                  )}
                  {designState?.design16 && (
                    <Design16
                      cData={cData}
                      handleInputChange={handleInputChange}
                    />
                  )}
                  {designState?.design17 && (
                    <Design17
                      cData={cData}
                      handleInputChange={handleInputChange}
                    />
                  )}
                  {designState?.design18 && (
                    <Design18
                      cData={cData}
                      handleInputChange={handleInputChange}
                    />
                  )}
                  {designState?.design19 && (
                    <Design19
                      cData={cData}
                      handleInputChange={handleInputChange}
                    />
                  )}
                  {designState?.design20 && (
                    <Design20
                      cData={cData}
                      handleInputChange={handleInputChange}
                    />
                  )}
                  {designState?.design21 && (
                    <Design21
                      cData={cData}
                      handleInputChange={handleInputChange}
                    />
                  )}
                  {designState?.design22 && (
                    <Design22
                      cData={cData}
                      handleInputChange={handleInputChange}
                    />
                  )}
                  {designState?.design23 && (
                    <Design23
                      cData={cData}
                      handleInputChange={handleInputChange}
                    />
                  )}
                  {designState?.design24 && (
                    <Design24
                      cData={cData}
                      handleInputChange={handleInputChange}
                    />
                  )}
                  {designState?.design25 && (
                    <Design25
                      cData={cData}
                      handleInputChange={handleInputChange}
                    />
                  )}
                  {designState?.design26 && (
                    <Design26
                      cData={cData}
                      handleInputChange={handleInputChange}
                    />
                  )}
                  {designState?.design27 && (
                    <Design27
                      cData={cData}
                      handleInputChange={handleInputChange}
                    />
                  )}
                  {designState?.design28 && (
                    <Design28
                      cData={cData}
                      handleInputChange={handleInputChange}
                    />
                  )}
                  {designState?.design29 && (
                    <Design29
                      cData={cData}
                      handleInputChange={handleInputChange}
                    />
                  )}
                  {designState?.design30 && (
                    <Design30
                      cData={cData}
                      handleInputChange={handleInputChange}
                    />
                  )}
                  {designState?.design31 && (
                    <Design31
                      cData={cData}
                      handleInputChange={handleInputChange}
                    />
                  )}
                  {designState?.design32 && (
                    <Design32
                      cData={cData}
                      handleInputChange={handleInputChange}
                    />
                  )}
                  {designState?.design33 && (
                    <Design33
                      cData={cData}
                      handleInputChange={handleInputChange}
                    />
                  )}
                  {designState?.design34 && (
                    <Design34
                      cData={cData}
                      handleInputChange={handleInputChange}
                    />
                  )}
                  {designState?.design35 && (
                    <Design35
                      cData={cData}
                      handleInputChange={handleInputChange}
                    />
                  )}
                  {designState?.design36 && (
                    <Design36
                      cData={cData}
                      handleInputChange={handleInputChange}
                    />
                  )}
                  {designState?.design37 && (
                    <Design37
                      cData={cData}
                      handleInputChange={handleInputChange}
                    />
                  )}
                  {designState?.design38 && (
                    <Design38
                      cData={cData}
                      handleInputChange={handleInputChange}
                    />
                  )}
                  {designState?.design39 && (
                    <Design39
                      cData={cData}
                      handleInputChange={handleInputChange}
                    />
                  )}
                  {designState?.heading1 && (
                    <Heading1
                      cData={cData}
                      handleInputChange={handleInputChange}
                    />
                  )}
                  {designState?.heading2 && (
                    <Heading2
                      cData={cData}
                      handleInputChange={handleInputChange}
                    />
                  )}
                  {designState?.heading3 && (
                    <Heading3
                      cData={cData}
                      handleInputChange={handleInputChange}
                    />
                  )}
                  {designState?.heading4 && (
                    <Heading4
                      cData={cData}
                      handleInputChange={handleInputChange}
                    />
                  )}
                  {designState?.heading5 && (
                    <Heading5
                      cData={cData}
                      handleInputChange={handleInputChange}
                    />
                  )}
                  {designState?.faq1 && (
                    <Faq1 cData={cData} handleInputChange={handleInputChange} />
                  )}
                  {designState?.faq2 && (
                    <Faq2 cData={cData} handleInputChange={handleInputChange} />
                  )}
                  {designState?.faq3 && (
                    <Faq3 cData={cData} handleInputChange={handleInputChange} />
                  )}
                  {designState?.donation && (
                    <Donation
                      cData={cData}
                      handleInputChange={handleInputChange}
                    />
                  )}

                  {designState?.overview && (
                    <Overview
                      cData={cData}
                      handleInputChange={handleInputChange}
                    />
                  )}
                </>
              </Form>
            )}
          </CardContent>
          <CardFooter className="flex justify-center px-0 pb-4">
            <Button
              type="submit"
              onClick={() => handleSubmit()}
              disabled={addEditLoading || !selectedDesign}
            >
              {addEditLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                'Submit'
              )}
            </Button>
          </CardFooter>
        </Card>

        <Dialog
          open={!!previewImage}
          onOpenChange={(open) => !open && setPreviewImage(null)}
        >
          <DialogContent className="sm:max-w-3xl">
            <div className="relative w-full">
              {previewImage && (
                <img
                  src={previewImage}
                  alt="Design Preview"
                  className="h-auto max-h-[80vh] w-full object-contain"
                />
              )}
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </PageContainer>
  );
};

export default ListForm;
