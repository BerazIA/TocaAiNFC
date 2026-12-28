import assert from 'node:assert/strict';
import test from 'node:test';

import { business } from '../src/business.config.js';
import {
  buildActions,
  instagramUrl,
  mapsUrl,
  onlyDigits,
  validateBusinessConfig,
  whatsappUrl,
} from '../src/lib/links.js';

test('onlyDigits remove formatação do telefone', () => {
  assert.equal(onlyDigits('+55 (19) 99999-9999'), '5519999999999');
});

test('whatsappUrl monta o link com a mensagem codificada', () => {
  assert.equal(
    whatsappUrl('5519999999999', 'Olá! Vim pela plaquinha.'),
    'https://wa.me/5519999999999?text=Ol%C3%A1!%20Vim%20pela%20plaquinha.',
  );
});

test('instagramUrl aceita usuário com ou sem @', () => {
  assert.equal(instagramUrl('@minha.loja'), 'https://www.instagram.com/minha.loja/');
  assert.equal(instagramUrl('minha.loja'), 'https://www.instagram.com/minha.loja/');
});

test('mapsUrl codifica o endereço', () => {
  assert.equal(
    mapsUrl('Loja Exemplo, São Paulo, SP'),
    'https://www.google.com/maps/search/?api=1&query=Loja%20Exemplo%2C%20S%C3%A3o%20Paulo%2C%20SP',
  );
});

test('a configuração de exemplo é válida', () => {
  assert.deepEqual(validateBusinessConfig(business), []);
});

test('a validação avisa quando os dados de exemplo continuam no ar', () => {
  const problems = validateBusinessConfig({ ...business, example: false });
  assert.ok(problems.some((problem) => problem.includes('WhatsApp de exemplo')));
  assert.ok(problems.some((problem) => problem.includes('Instagram de exemplo')));
});

test('buildActions ignora links vazios', () => {
  const actions = buildActions({
    links: { googleReview: 'https://www.google.com/maps', whatsapp: '', instagram: '', mapsQuery: '' },
  });
  assert.deepEqual(actions.map((action) => action.id), ['google']);
});
