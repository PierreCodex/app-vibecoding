import { getProducts } from "./actions";
import { getCatalogItems } from "../catalogs/actions";
import { ProductsTable } from "./components/products-table";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";

export const dynamic = 'force-dynamic';

export default async function ProductsPage() {

  const productsData = getProducts();
  const categoriesData = getCatalogItems('categorias');
  const marcasData = getCatalogItems('marcas');
  const unidadesData = getCatalogItems('unidades');

  const [products, categorias, marcas, unidades] = await Promise.all([
    productsData,
    categoriesData,
    marcasData,
    unidadesData
  ]);

  const catalogs = { categorias, marcas, unidades };

  return (
    <Suspense fallback={<ProductsSkeleton />}>
        <ProductsTable products={products} catalogs={catalogs} />
    </Suspense>
  );
}

function ProductsSkeleton() {
    return (
        <div className="space-y-4">
            <div className="flex justify-between items-center">
                <Skeleton className="h-10 w-48" />
                <Skeleton className="h-10 w-32" />
            </div>
            <div className="rounded-lg border">
                <div className="p-4">
                    <div className="space-y-3">
                        <Skeleton className="h-8 w-full" />
                        <Skeleton className="h-8 w-full" />
                        <Skeleton className="h-8 w-full" />
                        <Skeleton className="h-8 w-full" />
                    </div>
                </div>
            </div>
        </div>
    );
}
