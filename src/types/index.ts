import type { Timestamp } from 'firebase/firestore';

export type BaseCatalog = {
  id: string;
  nombre: string;
};

export type Categoria = BaseCatalog;

export type Marca = BaseCatalog;

export type UnidadMedida = BaseCatalog & {
  abreviatura: string;
};

export type Producto = {
  id: string;
  codigo: string;
  nombre: string;
  descripcion: string;
  precio_compra: number;
  precio_venta: number;
  precio_venta_mayor: number;
  stock: number;
  ubicacion_local: string;
  material: string;
  img_url: string;
  peso: number;
  medidas: string;
  fecha_vencimiento: string; // ISO YYYY-MM-DD
  categoria_id: string;
  marca_id: string;
  unidad_medida_id: string;
  created_at: Timestamp;
};

export type CatalogType = 'categorias' | 'marcas' | 'unidades';
