import { Suspense } from "react";
import Sort from "@/components/Sort";
import CarList from "@/components/CarList";
import Pagination from "@/components/Pagination";

export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <div className="showroom min-h-screen px-4 py-6 sm:px-6 sm:py-9">
      <div className="max-w-7xl w-full mx-auto flex flex-col gap-6">
        <header className="showroom-hero">
          <p>AutoShop / Каталог</p>
          <h1>Автосалон</h1>
          <div>Сравните цены, пробег и комплектации автомобилей.</div>
        </header>
        <Suspense fallback={null}>
          <Sort />
        </Suspense>
        <Suspense fallback={null}>
          <CarList />
        </Suspense>
        <Suspense fallback={null}>
          <Pagination />
        </Suspense>
      </div>
    </div>
  );
}
