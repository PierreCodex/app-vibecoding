import { PageHeader } from "@/components/page-header";
import { getCatalogItems, deleteCatalogItem } from "../actions";
import { CatalogTable } from "../components/catalog-table";

export default async function MarcasPage() {
  const marcas = await getCatalogItems('marcas');
  
  const columns = [
    { key: "nombre" as const, header: "Name" },
  ];

  return (
    <>
      <PageHeader
        title="Marcas"
        description="Manage your product brands."
      />
      <CatalogTable
        data={marcas}
        columns={columns}
        catalogType="marcas"
        deleteAction={deleteCatalogItem}
      />
    </>
  );
}
