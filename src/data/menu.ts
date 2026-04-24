export interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: 'PRATOS PRINCIPAIS' | 'ACOMPANHAMENTOS' | 'BEBIDAS' | 'EXTRAS';
}

export const MENU_DATA: MenuItem[] = [
  // PRATOS PRINCIPAIS
  { id: 'm1', name: '½ Pito', price: 6.00, category: 'PRATOS PRINCIPAIS' },
  { id: 'm2', name: 'Pito Inteiro', price: 9.90, category: 'PRATOS PRINCIPAIS' },
  { id: 'm3', name: 'Espetada de Porco', price: 7.00, category: 'PRATOS PRINCIPAIS' },
  { id: 'm4', name: 'Secretos de Porco', price: 8.00, category: 'PRATOS PRINCIPAIS' },
  { id: 'm5', name: 'Lagartinhos de Porco', price: 8.00, category: 'PRATOS PRINCIPAIS' },
  { id: 'm6', name: 'Especial Do Dia 1/2 Dose', price: 9.00, category: 'PRATOS PRINCIPAIS' },
  { id: 'm7', name: 'Domingo: Arroz à Valenciana 1/2 Dose', price: 12.00, category: 'PRATOS PRINCIPAIS' },
  { id: 'm8', name: 'Domingo: Arroz à Valenciana 1 Dose', price: 17.50, category: 'PRATOS PRINCIPAIS' },

  // ACOMPANHAMENTOS
  { id: 'a1', name: '½ Dose de Batata Frita', price: 3.10, category: 'ACOMPANHAMENTOS' },
  { id: 'a2', name: '1 Dose de Batata Frita', price: 5.00, category: 'ACOMPANHAMENTOS' },
  { id: 'a3', name: '½ Dose de Arroz', price: 2.80, category: 'ACOMPANHAMENTOS' },
  { id: 'a4', name: '1 Dose de Arroz', price: 4.10, category: 'ACOMPANHAMENTOS' },
  { id: 'a5', name: '½ Dose de Salada de Tomate', price: 3.90, category: 'ACOMPANHAMENTOS' },
  { id: 'a6', name: '1 Dose de Salada de Tomate', price: 4.50, category: 'ACOMPANHAMENTOS' },

  // BEBIDAS
  { id: 'b1', name: 'Água 20 CL', price: 1.20, category: 'BEBIDAS' },
  { id: 'b2', name: 'Água 1.5 L', price: 1.50, category: 'BEBIDAS' },
  { id: 'b3', name: 'Refrigerantes 33 CL', price: 2.00, category: 'BEBIDAS' },
  { id: 'b4', name: 'Refrigerantes 1.5 L', price: 3.50, category: 'BEBIDAS' },
  { id: 'b5', name: 'FRIZE Sabores', price: 2.00, category: 'BEBIDAS' },

  // EXTRAS
  { id: 'e1', name: 'Embalagem Takeaway', price: 0.50, category: 'EXTRAS' },
  { id: 'e2', name: 'Saco de Transporte', price: 0.10, category: 'EXTRAS' }
];