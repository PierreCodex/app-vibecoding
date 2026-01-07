"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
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
import { useToast } from "@/hooks/use-toast";
import { catalogSchema, unitOfMeasureSchema } from "@/schemas";
import { createCatalogItem, updateCatalogItem } from "../actions";
import type { CatalogType } from "@/types";

export type FormValues = { id?: string; nombre: string; abreviatura?: string };

interface CatalogFormDialogProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  catalogType: CatalogType;
  item: FormValues | null;
}

export function CatalogFormDialog({
  isOpen,
  setIsOpen,
  catalogType,
  item,
}: CatalogFormDialogProps) {
  const { toast } = useToast();
  const isEditing = !!item;
  const isUnit = catalogType === 'unidades';

  const currentSchema = isUnit ? unitOfMeasureSchema : catalogSchema;
  type CurrentSchemaType = z.infer<typeof currentSchema>;

  const form = useForm<CurrentSchemaType>({
    resolver: zodResolver(currentSchema),
    defaultValues: isEditing ? item : { nombre: "", ...(isUnit && { abreviatura: "" }) },
  });

  React.useEffect(() => {
    if (isOpen) {
      form.reset(isEditing ? item : { nombre: "", ...(isUnit && { abreviatura: "" }) });
    }
  }, [isOpen, item, isEditing, form, isUnit]);


  const onSubmit = async (values: CurrentSchemaType) => {
    const action = isEditing
      ? updateCatalogItem(catalogType, item!.id!, values as any)
      : createCatalogItem(catalogType, values as any);
      
    const result = await action;

    if (result.success) {
      toast({
        title: "Success",
        description: `Item ${isEditing ? "updated" : "created"} successfully.`,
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

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{isEditing ? "Edit" : "Add"} {catalogType.slice(0, -1)}</DialogTitle>
          <DialogDescription>
            {isEditing ? "Make changes to the item here." : "Add a new item to your catalog."}
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
            <FormField
              control={form.control}
              name="nombre"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nombre</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Electronics" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            {isUnit && (
              <FormField
                control={form.control}
                name="abreviatura"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Abreviatura</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., kg" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}
            <DialogFooter>
              <Button type="submit" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting ? "Saving..." : "Save changes"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
