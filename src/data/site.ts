// Datos de contacto (fuente: timaran.co, PROJECT_BRIEF.md §2)
export const site = {
  marca: 'Distribuciones Timaran',
  firma: 'Distribuciones Timaran · Insumos para perfumería fina',
  lema: 'Consume más esencia',
  /** Texto de la portada (PSD, capa 03). */
  descripcion:
    'Ecosistema Esencial reúne todas las líneas de Distribuciones Timaran para perfumar espacios, textiles, mascotas y piel. Fragancias, fórmulas y envases pensados para que tu marca crezca con productos rentables, fáciles de producir y de alta calidad.',
  whatsappGeneral: 'Hola, quiero cotizar productos de Ecosistema Esencial.',
  anio: 2026,
  whatsapp: {
    numero: '573021174571',
    display: '+57 302 117 4571',
  },
  telefonos: ['(+57) 302 1174571', '300 7625437', '300 6585835'],
  correo: 'distribucionestimaran7@gmail.com',
  direccion: 'Cra. 5 # 36A-36, B/ Las Delicias, Cali, Colombia',
  instagram: 'https://www.instagram.com/distribuciones_timaran',
} as const;

/** Enlace de WhatsApp con mensaje prellenado. */
export function whatsappUrl(text?: string): string {
  const base = `https://wa.me/${site.whatsapp.numero}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}
