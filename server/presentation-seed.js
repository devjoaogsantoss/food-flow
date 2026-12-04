import { openDatabase } from './database.js';
import { createReservationsApi } from '../src/services/reservationsApi.js';
import { createReceptionApi } from '../src/services/receptionApi.js';
import { createOrdersApi } from '../src/services/ordersApi.js';

const date = '2026-12-04';
const service = '17:45';
const rehearsals = [
  { name: 'TESTE 04/12 - Ana Lima (pagamento digital)', email: 'ensaio.digital@example.test', category: 2, dish: 'PRI001' },
  { name: 'TESTE 04/12 - Bruno Costa (pagamento presencial)', email: 'ensaio.presencial@example.test', category: 4, dish: 'PRI002' },
];

export async function seedPresentation(filename) {
  const store = openDatabase(filename);
  const { storage } = store;
  const reservations = createReservationsApi({ storage, now: () => new Date(`${date}T16:30:00-03:00`) });
  const reception = createReceptionApi({ storage, now: () => new Date(`${date}T${service}:00-03:00`) });
  const orders = createOrdersApi({ storage });

  try {
    await store.transaction(async () => {
      const existing = await reception.getReservations({ date, service });
      for (const [index, { name, email, category, dish }] of rehearsals.entries()) {
        if (existing.some(reservation => reservation.email === email)) continue;
        const table = (await reception.getTables()).find(row => row.capacity === category && row.status === 'pronta');
        if (!table) continue;
        const reservation = await reservations.confirm({
          date, service, tableCategory: category, partySize: category, guestName: name,
          whatsapp: `1190000000${index + 1}`, email, paymentStatus: 'aprovado',
        });
        await reception.registerArrival(reservation.id, 'recepcao', false);
        await reception.assignTable(reservation.id, table.id, 'recepcao');
        const { command } = await reception.confirmAssignedSeating(reservation.id, 'garcom');
        await orders.createOrder(command.id, [
          { productId: dish, quantity: category },
          { productId: 'BEB001', quantity: category },
        ], 'garcom', { notes: name });
      }
    });
  } finally {
    store.close();
  }
}
