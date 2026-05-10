import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import PlantCard from "@/components/PlantCard";
import SectionTitle from "@/components/SectionTitle";

export default function Home() {
  return (
    <main className="bg-black overflow-hidden">
      <Navbar />
      <Hero />

      {/* Trending Plants Section */}
      <section className="relative px-6 lg:px-12 py-32">
        {/* Background ambient light */}
        <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-green-900/10 blur-[150px] rounded-full -z-10" />
        
        <div className="max-w-7xl mx-auto">
          <SectionTitle title="Our Trendy plants" />

          {/* Adjusted Grid for the wider Glassmorphism cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <PlantCard
              title="For Your Desks Decorations"
              price="599"
              image="/images/plant.png"
            />

            <PlantCard
              title="Ficus Desks Decorations"
              price="799"
              image="/images/plant.png"
            />
            
            <div className="lg:col-span-2">
               <PlantCard
                title="Indoor Premium Greenery"
                price="399"
                image="/images/plant.png"
              />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}