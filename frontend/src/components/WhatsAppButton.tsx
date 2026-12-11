"use client";

import { Product } from "@/lib/products";
import { whatsappLink } from "@/lib/config";

interface WhatsAppButtonProps {
  selected?: Product[];
}

export function WhatsAppButton({ selected = [] }: WhatsAppButtonProps) {
  const lines = selected.length > 0
    ? selected.map((p) => `- ${p.name} (${p.description}) - ${p.price_Kz ? Number(p.price_Kz).toLocaleString('pt-AO') + ' Kz' : 'Sob consulta'}`)
    : [];

  const message = `Olá! Gostaria de orçamento para:\n${lines.join('\n')}`;
  const url = whatsappLink(message);

  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className="btn-primary mt-8 inline-block">
      Enviar seleção por WhatsApp{selected.length > 0 ? ` (${selected.length})` : ''}
    </a>
  );
}
