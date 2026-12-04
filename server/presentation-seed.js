import { openDatabase } from './database.js';
import { createReservationsApi } from '../src/services/reservationsApi.js';
import { createReceptionApi } from '../src/services/receptionApi.js';
import { createOrdersApi } from '../src/services/ordersApi.js';

const date = '2026-12-04';
const services = [
  { time: '17:45', counts: [8, 5, 2], surname: 'Lima' },
  { time: '20:00', counts: [8, 4, 2], surname: 'Costa' },
  { time: '22:15', counts: [8, 4, 2], surname: 'Rocha' },
];
const names = ['Ana', 'Bruno', 'Carla', 'Diego', 'Elisa', 'Fabio', 'Gabriela', 'Hugo', 'Isabela', 'Joao', 'Lara', 'Marcos', 'Nina', 'Otavio', 'Paula'];
const dishes = ['PRI001', 'PRI002', 'PRI003'];

export async function seedPresentation(filename) {
  const store = openDatabase(filename);
  const { storage } = store;
  const reservations = createReservationsApi({ storage, now: () => new Date(`${date}T16:30:00-03:00`) });
  const reception = createReceptionApi({ storage, now: () => new Date(`${date}T17:45:00-03:00`) });
  const orders = createOrdersApi({ storage });

  try {
    await store.transaction(async () => {
      for (const [serviceIndex, { time, counts, surname }] of services.entries()) {
        const existing = await reception.getReservations({ date, service: time });
        let guestIndex = 0;
        for (const [categoryIndex, count] of counts.entries()) {
          const category = [2, 4, 8][categoryIndex];
          const occupied = existing.filter(row => row.tableCategory === category && row.status !== 'cancelada').length;
          for (let slot = 0; slot < count; slot++, guestIndex++) {
            if (slot < occupied) continue;
            const number = serviceIndex * names.length + guestIndex;
            const reservation = await reservations.confirm({
              date, service: time, tableCategory: category, partySize: category,
              guestName: `TESTE 04/12 - ${names[guestIndex]} ${surname}`,
              whatsapp: `1190000${String(number).padStart(4, '0')}`,
              email: `demo0412.${number}@example.test`, paymentStatus: 'aprovado',
            });
            if (serviceIndex !== 0) continue;
            const table = (await reception.getTables()).find(row => row.capacity === category && row.status === 'pronta');
            if (!table) continue;
            await reception.registerArrival(reservation.id, 'recepcao', false);
            await reception.assignTable(reservation.id, table.id, 'recepcao');
            const { command } = await reception.confirmAssignedSeating(reservation.id, 'garcom');
            await orders.createOrder(command.id, [
              { productId: 'ENT001', quantity: category / 2 },
              { productId: dishes[number % dishes.length], quantity: category },
              { productId: 'BEB001', quantity: category },
            ], 'garcom', { notes: 'Pedido fictício de demonstração - 04/12.' });
          }
        }
      }
    });
  } finally {
    store.close();
  }
}
