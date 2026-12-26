const roles = 'canvas surface raised overlay controlSurface text secondaryText divider controlEdge interactiveText action onAction focus success warning error'.split(' ');
const kebab = name => name.replace(/[A-Z]/g, letter => '-' + letter.toLowerCase());

export function tokenGroups(source) {
  const groups = new Map();
  for (const [group, entries] of Object.entries(source)) {
    if (group.startsWith('$')) continue;
    const declarations = new Map();
    for (const [name, token] of Object.entries(entries)) {
      if (name.startsWith('$')) continue;
      const value = token.$value;
      const property = `--constellation-${group}-${name}`;
      if (Number.isFinite(value)) {
        declarations.set(property, String(value));
      } else if (Number.isFinite(value?.value) && ['px', 'rem'].includes(value.unit)) {
        declarations.set(property, value.value + value.unit);
      } else {
        throw new Error('Invalid token value: ' + property);
      }
    }
    groups.set(group, declarations);
  }
  if (!groups.size) throw new Error('No foundation tokens found');
  return groups;
}

export function complete(map) {
  return map && ['light', 'dark'].includes(map.scheme) &&
    roles.every(role => typeof map[role] === 'string' && /^#[0-9a-f]{6}$/i.test(map[role]));
}

export function colourProperties(map) {
  if (!complete(map)) throw new Error('Incomplete colour role map');
  return roles.map(role => ['--constellation-colour-' + kebab(role), map[role]]);
}
