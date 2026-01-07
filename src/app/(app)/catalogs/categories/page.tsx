import { PageHeader } from "@/components/page-header";
import { getCatalogItems, deleteCatalogItem } from "../actions";
import { CatalogTable } from "../components/catalog-table";

export default async function CategoriesPage() {
  const categories = await getCatalogItems('categorias');
  
  const columns = [
    { key: "nombre" as const, header: "Name" },
  ];

  return (
    <>
      <PageHeader
        title="Categorías"
        description="Manage your product categories."
      />
      <CatalogTable
        data={categories}
        columns={columns}
        catalogType="categorias"
        deleteAction={deleteCatalogItem}
      />
    </>
  );
}
