import React from 'react';
import FAQViewPage from '../faq-view-page';

export default function page({ params }: any) {
  console.log('The params value in the FAQ is:', params.get('faqid'));
  return <div>{/* <FAQViewPage /> */}</div>;
}
