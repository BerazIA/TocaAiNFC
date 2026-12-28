const HEX_COLOR = /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i;
const INSTAGRAM_HANDLE = /^[a-zA-Z0-9._]{1,30}$/;

export function onlyDigits(value = '') {
  return String(value).replace(/\D/g, '');
}

export function whatsappUrl(phone, message = '') {
  const digits = onlyDigits(phone);
  if (!digits) return '';

  const base = `https://wa.me/${digits}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function instagramUrl(handle = '') {
  const cleanHandle = String(handle).trim().replace(/^@/, '');
  return cleanHandle ? `https://www.instagram.com/${cleanHandle}/` : '';
}

export function mapsUrl(query = '') {
  const cleanQuery = String(query).trim();
  return cleanQuery
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(cleanQuery)}`
    : '';
}

function isHttpsUrl(value = '') {
  try {
    return new URL(value).protocol === 'https:';
  } catch {
    return false;
  }
}

/**
 * Confere a configuração e devolve uma lista de problemas em português.
 * Lista vazia significa que está tudo certo para publicar.
 */
export function validateBusinessConfig(config) {
  const problems = [];
  const links = config?.links ?? {};
  const colors = config?.colors ?? {};

  if (!config?.name?.trim()) {
    problems.push('Informe o nome do negócio em business.config.js.');
  }

  if (links.googleReview && !isHttpsUrl(links.googleReview)) {
    problems.push('O link de avaliação do Google precisa ser uma URL https válida.');
  }

  const phoneDigits = onlyDigits(links.whatsapp);
  if (links.whatsapp && (phoneDigits.length < 10 || phoneDigits.length > 15)) {
    problems.push('O WhatsApp precisa ter código do país, DDD e número, só com dígitos.');
  }
  if (!config?.example && phoneDigits.endsWith('999999999')) {
    problems.push('Troque o WhatsApp de exemplo pelo número real do negócio.');
  }

  const handle = String(links.instagram ?? '').trim().replace(/^@/, '');
  if (handle && !INSTAGRAM_HANDLE.test(handle)) {
    problems.push('O Instagram deve ser só o usuário, sem espaços e sem o @.');
  }
  if (!config?.example && handle === 'seu.instagram') {
    problems.push('Troque o Instagram de exemplo pelo usuário real do negócio.');
  }

  for (const [name, value] of Object.entries(colors)) {
    if (value && !HEX_COLOR.test(value)) {
      problems.push(`A cor "${name}" precisa estar no formato hexadecimal, como #B9F227.`);
    }
  }

  return problems;
}

/**
 * Monta os botões da página do negócio a partir da configuração.
 * Links vazios são ignorados, então dá para usar só os que fizerem sentido.
 */
export function buildActions(config) {
  const links = config?.links ?? {};
  const actions = [
    {
      id: 'google',
      label: 'Avaliar no Google',
      description: 'Sua avaliação ajuda outros clientes a encontrarem o negócio.',
      href: links.googleReview,
      primary: true,
    },
    {
      id: 'whatsapp',
      label: 'Chamar no WhatsApp',
      description: 'Tire dúvidas e peça informações direto com a loja.',
      href: whatsappUrl(links.whatsapp, links.whatsappMessage),
    },
    {
      id: 'instagram',
      label: 'Ver o Instagram',
      description: 'Veja fotos, novidades e bastidores.',
      href: instagramUrl(links.instagram),
    },
    {
      id: 'maps',
      label: 'Como chegar',
      description: 'Abra a rota até o negócio no Google Maps.',
      href: mapsUrl(links.mapsQuery),
    },
  ];

  return actions.filter((action) => action.href);
}
