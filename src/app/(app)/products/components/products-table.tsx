"use client";

import React, { useState, useMemo } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, Pencil, Plus, Trash2 } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";
import { formatCurrency } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import type { Categoria, Marca, UnidadMedida, Producto } from "@/types";
import { deleteProduct } from "../actions";
import { ProductFormDialog } from "./product-form-dialog";
import { PageHeader } from "@/components/page-header";

type FullProducto = Producto & { categoria?: Categoria, marca?: Marca, unidad_medida?: UnidadMedida };

interface ProductsTableProps {
  products: FullProducto[];
  catalogs: {
    categorias: Categoria[];
    marcas: Marca[];
    unidades: UnidadMedida[];
  };
}

export function ProductsTable({ products: initialProducts, catalogs }: ProductsTableProps) {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isAlertOpen, setIsAlertOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<FullProducto | null>(null);
  const [productToDelete, setProductToDelete] = useState<string | null>(null);
  const { toast } = useToast();

  const handleEdit = (product: FullProducto) => {
    setSelectedProduct(product);
    setIsFormOpen(true);
  };

  const handleDelete = (id: string) => {
    setProductToDelete(id);
    setIsAlertOpen(true);
  };

  const confirmDelete = async () => {
    if (productToDelete) {
      const result = await deleteProduct(productToDelete);
      if (result.success) {
        toast({
          title: "Success",
          description: "Product deleted successfully.",
        });
      } else {
        toast({
          title: "Error",
          description: result.error || "Failed to delete product.",
          variant: "destructive",
        });
      }
      setProductToDelete(null);
      setIsAlertOpen(false);
    }
  };
  
  const handleFormOpen = (open: boolean) => {
    if (!open) {
      setSelectedProduct(null);
    }
    setIsFormOpen(open);
  }

  const productsWithCatalogs = useMemo(() => {
    return initialProducts.map(p => ({
        ...p,
        categoria: catalogs.categorias.find(c => c.id === p.categoria_id),
        marca: catalogs.marcas.find(m => m.id === p.marca_id),
        unidad_medida: catalogs.unidades.find(u => u.id === p.unidad_medida_id),
    }));
  }, [initialProducts, catalogs]);

  return (
    <>
      <PageHeader
        title="Productos"
        description="Manage your inventory of products."
        actions={
          <Button onClick={() => setIsFormOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Add Product
          </Button>
        }
      />
      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Código</TableHead>
              <TableHead>Producto</TableHead>
              <TableHead>Categoría</TableHead>
              <TableHead>Precio Venta</TableHead>
              <TableHead>Stock</TableHead>
              <TableHead className="w-[50px] text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {productsWithCatalogs.length > 0 ? (
              productsWithCatalogs.map((product) => (
                <TableRow key={product.id}>
                  <TableCell className="font-mono text-sm">{product.codigo}</TableCell>
                  <TableCell className="font-medium">{product.nombre}</TableCell>
                  <TableCell>{product.categoria?.nombre || "-"}</TableCell>
                  <TableCell>{formatCurrency(product.precio_venta)}</TableCell>
                  <TableCell>
                    <Badge variant={product.stock <= 0 ? "destructive" : product.stock < 10 ? "secondary" : "default"}>
                      {product.stock} {product.unidad_medida?.abreviatura}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <span className="sr-only">Open menu</span>
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleEdit(product)}>
                          <Pencil className="mr-2 h-4 w-4" />
                          <span>Edit</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleDelete(product.id)}>
                          <Trash2 className="mr-2 h-4 w-4" />
                          <span>Delete</span>
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} className="h-24 text-center">
                  No products found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <ProductFormDialog
        isOpen={isFormOpen}
        setIsOpen={handleFormOpen}
        product={selectedProduct}
        catalogs={catalogs}
      />
      
      <AlertDialog open={isAlertOpen} onOpenChange={setIsAlertOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the product from your inventory.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete}>Continue</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
