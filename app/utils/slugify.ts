export function slugify(text: string): string {
    return text
      .toLowerCase()
      .normalize("NFD")                 // elimina acentos
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/\s+/g, "-")             // espacios → guiones
      .replace(/[^a-z0-9-]/g, "")       // elimina caracteres raros
      .trim();
  }
  