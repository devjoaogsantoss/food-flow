import { randomBytes } from 'node:crypto';
import { writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { openDatabase } from './database.js';
import { hashPassword } from './auth.js';
const filename = process.env.FOOD_FLOW_DB ?? 'data/food-flow.sqlite';
const store = openDatabase(filename);
const accessPath = resolve(dirname(filename), 'initial-access.txt');
const users = [['01510041','garcom'], ['15152018','recepcao'], ['00589510','cozinha']];
const configuredPasswords = users.map(([, role]) => process.env['FOOD_FLOW_PASSWORD_' + role.toUpperCase()]);
const managedAccess = configuredPasswords.some(password => password !== undefined);
const created = [];
try {
  if (managedAccess && configuredPasswords.some(password => !password)) {
    throw new Error('Configure as três senhas iniciais da equipe.');
  }
  await store.transaction(() => {
    for (const [index, [id, role]] of users.entries()) {
      if (store.db.prepare('SELECT id FROM users WHERE id=?').get(id)) continue;
      const password = configuredPasswords[index] ?? randomBytes(18).toString('base64url');
      store.db.prepare('INSERT INTO users VALUES(?,?,?)').run(id, hashPassword(password), role);
      created.push(`${role} | matrícula: ${id} | senha: ${password}`);
    }
    if (created.length && !managedAccess) {
      if (existsSync(accessPath)) throw new Error('Arquivo de acesso já existe. Preserve-o antes de cadastrar novos usuários.');
      mkdirSync(dirname(accessPath), { recursive: true });
      writeFileSync(accessPath, created.join('\n') + '\n', { flag: 'wx', mode: 0o600 });
    }
  });
  if (!created.length) console.log('Contas já existentes preservadas.');
  else if (managedAccess) console.log('Contas iniciais criadas com as credenciais configuradas no ambiente.');
  else console.log(`Contas criadas. Credenciais locais em ${accessPath}. Não versionar nem compartilhar o arquivo completo.`);
} finally { store.close(); }
