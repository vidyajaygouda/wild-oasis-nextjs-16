import { Cabin } from "@/app/_components/Cabin";
import Reservations from "@/app/_components/Reservations";
import Spinner from "@/app/_components/Spinner";
import { getCabin, getCabins } from "@/app/_lib/data-service";
import { Suspense } from "react";


export async function generateMetadata({ params }) {
  const {slug} = await params;
  const { name } = await getCabin(slug);
  return { title: `Cabin ${name}` };
}

export async function generateStaticParams() {
  const cabins = await getCabins();
  const ids = cabins.map(cabin => ({id: String(cabin.id)}));
  return ids;
}

export default async function Page({params}) {

  const {slug} = await params;
  const cabin = await getCabin(slug);

  return (
    <div className="max-w-6xl mx-auto mt-8">
      
      <Cabin cabin = {cabin}/>
      <div>
        <h2 className="text-5xl font-semibold text-center mb-10 text-accent-400">
          Reserve {cabin.name} today. Pay on arrival.
        </h2>
        <Suspense fallback={<Spinner/>}>
          <Reservations cabin = {cabin}/>
        </Suspense>
        
      </div>
    </div>
  );
}
