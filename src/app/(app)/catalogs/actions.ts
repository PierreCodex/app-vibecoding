"use server";

import { revalidatePath } from "next/cache";
import { collection, addDoc, updateDoc, deleteDoc, doc, getDocs, serverTimestamp, query } from "firebase/firestore";
import { db } from "@/lib/firebase";
import type { CatalogType } from "@/types";

type CatalogData = {
  nombre: string;
  abreviatura?: string;
};

export async function createCatalogItem(collectionName: CatalogType, data: CatalogData) {
  try {
    await addDoc(collection(db, collectionName), {
      ...data,
      created_at: serverTimestamp(),
    });
    revalidatePath(`/catalogs/${collectionName}`);
    return { success: true };
  } catch (error) {
    console.error("Error creating document: ", error);
    return { success: false, error: "Failed to create item." };
  }
}

export async function updateCatalogItem(collectionName: CatalogType, id: string, data: CatalogData) {
  try {
    const docRef = doc(db, collectionName, id);
    await updateDoc(docRef, data);
    revalidatePath(`/catalogs/${collectionName}`);
    return { success: true };
  } catch (error) {
    console.error("Error updating document: ", error);
    return { success: false, error: "Failed to update item." };
  }
}

export async function deleteCatalogItem(collectionName: CatalogType, id: string) {
  try {
    await deleteDoc(doc(db, collectionName, id));
    revalidatePath(`/catalogs/${collectionName}`);
    return { success: true };
  } catch (error) {
    console.error("Error deleting document: ", error);
    return { success: false, error: "Failed to delete item." };
  }
}

export async function getCatalogItems(collectionName: CatalogType) {
    try {
        const q = query(collection(db, collectionName));
        const querySnapshot = await getDocs(q);
        const items = querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));
        return items as {id: string, nombre: string, abreviatura?: string}[];
    } catch (error) {
        console.error(`Error getting ${collectionName}: `, error);
        return [];
    }
}
