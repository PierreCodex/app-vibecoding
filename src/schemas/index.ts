import { z } from 'zod';

export const productSchema = z.object({
  codigo: z.string().min(1, 'El código es requerido'),
  nombre: z.string().min(1, 'El nombre es requerido'),
  descripcion: z.string().optional().default(''),
  precio_compra: z.coerce.number().optional().default(0),
  precio_venta: z.coerce.number().min(0, 'El precio de venta debe ser positivo'),
  precio_venta_mayor: z.coerce.number().min(0, 'El precio de venta por mayor debe ser positivo'),
  stock: z.coerce.number(),
  ubicacion_local: z.string().optional().default(''),
  material: z.string().optional().default(''),
  img_url: z.string().url('URL de imagen inválida').optional().default(''),
  peso: z.coerce.number().optional().default(0),
  medidas: z.string().optional().default(''),
  fecha_vencimiento: z.string().optional().default(''),
  categoria_id: z.string().min(1, 'La categoría es requerida'),
  marca_id: z.string().min(1, 'La marca es requerida'),
  unidad_medida_id: z.string().min(1, 'La unidad de medida es requerida'),
});

export const catalogSchema = z.object({
  nombre: z.string().min(1, "El nombre es requerido"),
});

export const unitOfMeasureSchema = z.object({
  nombre: z.string().min(1, "El nombre es requerido"),
  abreviatura: z.string().min(1, "La abreviatura es requerida"),
});
