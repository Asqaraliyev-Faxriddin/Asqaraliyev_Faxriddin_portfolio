// 'use client';

// import { useEffect, useState } from 'react';
// import { useRouter } from 'next/navigation';
// import LoadingAnimation from '@/components/LoadingAnimation';
// import LandingPage from "@/components/LandingPage";

// export default function HomePage() {
//   const router = useRouter();
//   const [showLoading, setShowLoading] = useState(false);
//   const [showLanding, setShowLanding] = useState(false);



//   const handleLoadingComplete = () => {
//     setShowLoading(false);
//     setShowLanding(true);
//   };

//   if (showLoading) {
//     return <LoadingAnimation onComplete={handleLoadingComplete} />;
//   }

//   if (showLanding) {
//     return <LandingPage />;
//   }

//   return null;
// }


import React from 'react'

function Page() {
  return (
    <div>page</div>
  )
}

export default Page