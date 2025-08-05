import Container from "./components/container";
import Navbar from "./components/navbar";
import Hero from "./components/hero";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col items-center relative h-screen [background:radial-gradient(125%_100%_at_50%_0%,_#FFF_6.32%,_#E0F0FF_29.28%,_#E7EFFD_68%,_#FFF_100%)] ">
      <Container className="w-full">
        <Navbar />
        <Hero />
      </Container>
      <div className="max-w-7xl p-2">
        <Image 
        src="/banner.png"
        alt="Banner"
        width={1000}
        height={1000}
        className="rounded-xl w-full object-left-top shadow-md mask-b-from-0 to-100%"
       />
      </div>
    </div>
  );
}
