import React from 'react';
import ListViewPage from '../_components/lists-view-page';
import PoojaFAQListPage from '../_components/faq/pooja-faq-list-page';

export default function page({ params }: any) {
  const isFAQ = params?.listid === 'faq';
  return <div>{isFAQ ? <PoojaFAQListPage /> : <ListViewPage />}</div>;
}
