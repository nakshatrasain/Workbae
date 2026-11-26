import { Nav } from "@/components/Nav";
import { HeroFloors } from "@/components/sections/HeroFloors";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <HeroFloors />
        <section className="section-y container-x" id="enquire">
          <p>More sections coming…</p>
        </section>
      </main>
    </>
  );
}
