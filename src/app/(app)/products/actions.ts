"use server";

import { revalidatePath } from "next/cache";
import { collection, addDoc, updateDoc, deleteDoc, doc, serverTimestamp, getDocs, query, where } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { productSchema } from "@/schemas";
import { z } from "zod";
import { Producto } from "@/types";

type ProductFormValues = z.infer<typeof productSchema>;

export async function getProducts() {
    try {
        const q = query(collection(db, "productos"));
        const querySnapshot = await getDocs(q);
        const products = querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        })) as Producto[];
        return products;
    } catch (error) {
        console.error("Error getting products: ", error);
        return [];
    }
}


export async function createProduct(data: ProductFormValues) {
  try {
    const validatedData = productSchema.parse(data);
    await addDoc(collection(db, "productos"), {
      ...validatedData,
      created_at: serverTimestamp(),
    });
    revalidatePath("/products");
    return { success: true };
  } catch (error) {
    console.error("Error creating product: ", error);
    if (error instanceof z.ZodError) {
      return { success: false, error: "Validation failed", issues: error.errors };
    }
    return { success: false, error: "Failed to create product." };
  }
}

export async function updateProduct(id: string, data: ProductFormValues) {
  try {
    const validatedData = productSchema.parse(data);
    const docRef = doc(db, "productos", id);
    await updateDoc(docRef, validatedData as any);
    revalidatePath("/products");
    return { success: true };
  } catch (error) {
    console.error("Error updating product: ", error);
    if (error instanceof z.ZodError) {
      return { success: false, error: "Validation failed", issues: error.errors };
    }
    return { success: false, error: "Failed to update product." };
  }
}

export async function deleteProduct(id: string) {
  try {
    await deleteDoc(doc(db, "productos", id));
    revalidatePath("/products");
    return { success: true };
  } catch (error) {
    console.error("Error deleting product: ", error);
    return { success: false, error: "Failed to delete product." };
  }
}
