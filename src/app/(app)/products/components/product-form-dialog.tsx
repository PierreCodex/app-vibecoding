"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { productSchema } from "@/schemas";
import { createProduct, updateProduct } from "../actions";
import type { Categoria, Marca, UnidadMedida, Producto } from "@/types";
import { Camera, Loader2 } from "lucide-react";
import { BarcodeScanner } from "./barcode-scanner";

type ProductFormValues = z.infer<typeof productSchema>;
type FullProducto = Producto & { categoria?: Categoria, marca?: Marca, unidad_medida?: UnidadMedida };

interface ProductFormDialogProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  product: FullProducto | null;
  catalogs: {
    categorias: Categoria[];
    marcas: Marca[];
    unidades: UnidadMedida[];
  };
}

export function ProductFormDialog({
  isOpen,
  setIsOpen,
  product,
  catalogs,
}: ProductFormDialogProps) {
  const { toast } = useToast();
  const [isScannerOpen, setScannerOpen] = useState(false);
  const isEditing = !!product;

  const form = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: isEditing
      ? { ...product, fecha_vencimiento: product.fecha_vencimiento || '' }
      : {
          codigo: "", nombre: "", descripcion: "", precio_compra: 0,
          precio_venta: 0, precio_venta_mayor: 0, stock: 0,
          ubicacion_local: "", material: "", img_url: "", peso: 0,
          medidas: "", fecha_vencimiento: "", categoria_id: "",
          marca_id: "", unidad_medida_id: "",
        },
  });

  React.useEffect(() => {
    if (isOpen) {
      form.reset(isEditing
        ? { ...product, fecha_vencimiento: product.fecha_vencimiento || '' }
        : {
            codigo: "", nombre: "", descripcion: "", precio_compra: 0,
            precio_venta: 0, precio_venta_mayor: 0, stock: 0,
            ubicacion_local: "", material: "", img_url: "", peso: 0,
            medidas: "", fecha_vencimiento: "", categoria_id: "",
            marca_id: "", unidad_medida_id: "",
        });
    }
  }, [isOpen, product, isEditing, form]);

  const onSubmit = async (values: ProductFormValues) => {
    const action = isEditing
      ? updateProduct(product.id, values)
      : createProduct(values);
      
    const result = await action;

    if (result.success) {
      toast({
        title: "Success",
        description: `Product ${isEditing ? "updated" : "created"} successfully.`,
      });
      setIsOpen(false);
    } else {
      toast({
        title: "Error",
        description: result.error || "An unexpected error occurred.",
        variant: "destructive",
      });
    }
  };

  const handleScanSuccess = (decodedText: string) => {
    form.setValue("codigo", decodedText, { shouldValidate: true });
    setScannerOpen(false);
  };

  return (
    <>
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>{isEditing ? "Edit Product" : "Create New Product"}</DialogTitle>
          </DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="max-h-[70vh] overflow-y-auto pr-2 space-y-4 py-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="codigo"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Código (Barcode)</FormLabel>
                      <div className="flex gap-2">
                        <FormControl>
                          <Input placeholder="Scan or type code" {...field} />
                        </FormControl>
                        <Button type="button" variant="outline" size="icon" onClick={() => setScannerOpen(true)}>
                          <Camera className="h-4 w-4" />
                        </Button>
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="nombre"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nombre del Producto</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Laptop Pro 15 inch" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="descripcion"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Descripción</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Product details..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <FormField control={form.control} name="precio_compra" render={({ field }) => ( <FormItem><FormLabel>Precio Compra</FormLabel><FormControl><Input type="number" step="0.01" {...field} /></FormControl><FormMessage /></FormItem> )} />
                <FormField control={form.control} name="precio_venta" render={({ field }) => ( <FormItem><FormLabel>Precio Venta</FormLabel><FormControl><Input type="number" step="0.01" {...field} /></FormControl><FormMessage /></FormItem> )} />
                <FormField control={form.control} name="precio_venta_mayor" render={({ field }) => ( <FormItem><FormLabel>Precio Venta x Mayor</FormLabel><FormControl><Input type="number" step="0.01" {...field} /></FormControl><FormMessage /></FormItem> )} />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <FormField control={form.control} name="stock" render={({ field }) => ( <FormItem><FormLabel>Stock</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem> )} />
                <FormField control={form.control} name="categoria_id" render={({ field }) => ( <FormItem><FormLabel>Categoría</FormLabel><Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Select a category" /></SelectTrigger></FormControl><SelectContent>{catalogs.categorias.map(c => <SelectItem key={c.id} value={c.id}>{c.nombre}</SelectItem>)}</SelectContent></Select><FormMessage /></FormItem> )} />
                <FormField control={form.control} name="marca_id" render={({ field }) => ( <FormItem><FormLabel>Marca</FormLabel><Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Select a brand" /></SelectTrigger></FormControl><SelectContent>{catalogs.marcas.map(m => <SelectItem key={m.id} value={m.id}>{m.nombre}</SelectItem>)}</SelectContent></Select><FormMessage /></FormItem> )} />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <FormField control={form.control} name="unidad_medida_id" render={({ field }) => ( <FormItem><FormLabel>Unidad de Medida</FormLabel><Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Select a unit" /></SelectTrigger></FormControl><SelectContent>{catalogs.unidades.map(u => <SelectItem key={u.id} value={u.id}>{u.nombre} ({u.abreviatura})</SelectItem>)}</SelectContent></Select><FormMessage /></FormItem> )} />
                <FormField control={form.control} name="ubicacion_local" render={({ field }) => ( <FormItem><FormLabel>Ubicación</FormLabel><FormControl><Input placeholder="e.g., Aisle 5, Shelf 3" {...field} /></FormControl><FormMessage /></FormItem> )} />
                <FormField control={form.control} name="fecha_vencimiento" render={({ field }) => ( <FormItem><FormLabel>Fecha de Vencimiento</FormLabel><FormControl><Input type="date" {...field} /></FormControl><FormMessage /></FormItem> )} />
              </div>
              
               <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <FormField control={form.control} name="peso" render={({ field }) => ( <FormItem><FormLabel>Peso (kg)</FormLabel><FormControl><Input type="number" step="0.01" {...field} /></FormControl><FormMessage /></FormItem> )} />
                <FormField control={form.control} name="medidas" render={({ field }) => ( <FormItem><FormLabel>Medidas (cm)</FormLabel><FormControl><Input placeholder="e.g., 10x20x30" {...field} /></FormControl><FormMessage /></FormItem> )} />
                <FormField control={form.control} name="material" render={({ field }) => ( <FormItem><FormLabel>Material</FormLabel><FormControl><Input placeholder="e.g., Plastic" {...field} /></FormControl><FormMessage /></FormItem> )} />
              </div>
              
              <DialogFooter className="pt-4">
                <Button type="submit" disabled={form.formState.isSubmitting}>
                  {form.formState.isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  {isEditing ? "Save Changes" : "Create Product"}
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
      
      <Dialog open={isScannerOpen} onOpenChange={setScannerOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Scan Barcode</DialogTitle>
          </DialogHeader>
          <BarcodeScanner onScanSuccess={handleScanSuccess} />
        </DialogContent>
      </Dialog>
    </>
  );
}
