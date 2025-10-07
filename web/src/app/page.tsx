import Hero from "@/components/hero";

export default function Home() {
  return (
    <div className="font-sans flex flex-col items-center justify-items-center min-h-screen p-4  sm:p-12 sm:py-8 ">
      
      <main className="h-screen rounded-lg w-full">
        <Hero />
      

      </main>
      <footer>Footer</footer>
     
    </div>
  );
}
