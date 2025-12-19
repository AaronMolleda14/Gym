import { memberships } from "@/app/data/memberships";

export interface Service {
  name: string;
  description: string;
}

export function getAllServices(): Service[] {
  const allFeatures = memberships.flatMap(membership => membership.features);
  const uniqueFeatures = Array.from(new Set(allFeatures));
  
  return uniqueFeatures.map(feature => ({
    name: feature,
    description: getServiceDescription(feature),
  }));
}

function getServiceDescription(serviceName: string): string {
  const descriptions: Record<string, string> = {
    "Acceso total máquinas": "Disfruta de acceso completo a todas nuestras máquinas de última generación para un entrenamiento completo.",
    "Acceso a comedor": "Relájate y disfruta de nuestras instalaciones de comedor después de tu entrenamiento.",
    "Uso de locker": "Guarda tus pertenencias de forma segura en nuestros lockers disponibles.",
    "Vestidores y duchas": "Accede a nuestros vestidores y duchas completamente equipados para tu comodidad.",
    "Entrenador personal": "Recibe atención personalizada con nuestros entrenadores certificados para alcanzar tus objetivos.",
    "Invitado con limitaciones": "Trae un invitado con acceso limitado a nuestras instalaciones.",
    "Acceso a piscina y canchas": "Disfruta de acceso completo a nuestra piscina y canchas deportivas.",
    "Invitado con acceso total": "Trae un invitado con acceso completo a todas nuestras instalaciones y servicios.",
    "Descuentos en comedor": "Obtén descuentos especiales en nuestro comedor y servicios adicionales.",
  };
  
  return descriptions[serviceName] || `Servicio disponible en nuestras instalaciones: ${serviceName}`;
}

