"use client"
import { useRouter } from "next/navigation";

export default function Home() {
  
  let router = useRouter();
  
  return (
    router.replace('/uz')

  );
}
