import { Suspense } from "react";
import Sort from "@/components/Sort";
import CarList from "@/components/CarList";
import Pagination from "@/components/Pagination";

export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 flex flex-col gap-6 px-2 py-4 sm:px-4 sm:py-6">
      <h1 className="sr-only">Каталог автомобилей</h1>
      <div className="max-w-7xl w-full mx-auto flex flex-col gap-6">
        <Suspense fallback={null}>
          <Sort />
        </Suspense>
        <Suspense fallback={<p role="status">Загрузка автомобилей…</p>}>
          <CarList />
        </Suspense>
        <Suspense fallback={null}>
          <Pagination />
        </Suspense>
      </div>
    </main>
  );
}
