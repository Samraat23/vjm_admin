import React from 'react';
import ListViewPage from '../_components/lists-view-page';
import PoojaFAQListPage from '../_components/faq/pooja-faq-list-page';

export default function page({ params }: any) {
  const isFAQ = params?.listid === 'faq';
  console.log('The params value is:', isFAQ);
  return <div>{isFAQ ? <PoojaFAQListPage /> : <ListViewPage />}</div>;
}
