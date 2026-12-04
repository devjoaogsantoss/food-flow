import { staffMembers } from '../src/lib/staff.js';

const passwords = {
  recepcao: 'DemoRecepcao04',
  garcom: 'DemoSalao04',
  cozinha: 'DemoCozinha04',
};

export const demoStaff = Object.entries(staffMembers).map(([registration, { role }]) => ({
  registration, role, password: passwords[role],
}));
