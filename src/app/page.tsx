import Image from "next/image";
import { getAssetPath } from "@/shared";

export default function Home() {
  return (
    <>
      <main className="flex-1 p-8 space-y-4">
        <h1 className="text-2xl font-semibold">Rockbot League</h1>
        <p>Coming soon!</p>
        <Image src={getAssetPath("/burger_turtlebot.jpg")} alt="Rockbot League" width={100} height={100} />
      </main>
      <footer className="p-8">
        <p>Karina Anders · Jai Sharma · Deena Sun</p>
      </footer>
    </>
  );
}
