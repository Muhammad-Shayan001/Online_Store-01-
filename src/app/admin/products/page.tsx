import { getProducts } from "@/lib/actions";
import ProductsClient from "./ProductsClient";

export const dynamic = 'force-dynamic';

interface SearchParams {
  [key: string]: string | string[] | undefined;
}

export default async function AdminProductsPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const awaitedParams = await searchParams;
  const search = typeof awaitedParams.search === 'string' ? awaitedParams.search : undefined;
  const page = typeof awaitedParams.page === 'string' ? parseInt(awaitedParams.page) : 1;

  const { products } = await getProducts({ 
    search, 
    page,
    limit: 50 // Show more products in admin
  });

  return (
    <ProductsClient products={products} search={search} />
  );
}
