import { PageHeader } from "@/components/page-header";
import { getCatalogItems, deleteCatalogItem } from "../actions";
import { CatalogTable } from "../components/catalog-table";

export default async function UnidadesPage() {
  const unidades = await getCatalogItems('unidades');

  const columns = [
    { key: "nombre" as const, header: "Name" },
    { key: "abreviatura" as const, header: "Abbreviation" },
  ];

  return (
    <>
      <PageHeader
        title="Unidades de Medida"
        description="Manage your units of measure."
      />
      <CatalogTable
        data={unidades}
        columns={columns}
        catalogType="unidades"
        deleteAction={deleteCatalogItem}
      />
    </>
  );
}
