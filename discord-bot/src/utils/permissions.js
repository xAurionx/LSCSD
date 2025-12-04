import dotenv from 'dotenv';

dotenv.config();

// Mapeo de rangos a roles de Discord
export const RANK_ROLES = {
  'Sheriff': process.env.ROLE_SHERIFF,
  'Undersheriff': process.env.ROLE_UNDERSHERIFF,
  'Capitán': process.env.ROLE_CAPITAN,
  'Teniente': process.env.ROLE_TENIENTE,
  'Sargento': process.env.ROLE_SARGENTO,
  'Cabo': process.env.ROLE_CABO,
  'Oficial': process.env.ROLE_OFICIAL,
  'Cadete': process.env.ROLE_CADETE,
};

// Jerarquía de rangos (menor número = mayor rango)
export const RANK_HIERARCHY = {
  'Sheriff': 1,
  'Undersheriff': 2,
  'Capitán': 3,
  'Teniente': 4,
  'Sargento': 5,
  'Cabo': 6,
  'Oficial': 7,
  'Cadete': 8,
};

/**
 * Verifica si un usuario tiene un rol específico
 */
export function hasRole(member, roleId) {
  return member.roles.cache.has(roleId);
}

/**
 * Verifica si un usuario es administrador
 */
export function isAdmin(member) {
  return hasRole(member, process.env.ADMIN_ROLE_ID) || 
         member.permissions.has('Administrator');
}

/**
 * Verifica si un usuario es moderador o superior
 */
export function isModerator(member) {
  return isAdmin(member) || hasRole(member, process.env.MODERATOR_ROLE_ID);
}

/**
 * Verifica si un usuario tiene un rango mínimo
 */
export function hasMinimumRank(member, requiredRank) {
  const userRank = getUserRank(member);
  
  if (!userRank) return false;
  
  const userLevel = RANK_HIERARCHY[userRank];
  const requiredLevel = RANK_HIERARCHY[requiredRank];
  
  return userLevel <= requiredLevel;
}

/**
 * Obtiene el rango del usuario basado en sus roles de Discord
 */
export function getUserRank(member) {
  for (const [rank, roleId] of Object.entries(RANK_ROLES)) {
    if (roleId && hasRole(member, roleId)) {
      return rank;
    }
  }
  return null;
}

/**
 * Sincroniza los roles de Discord con el rango de la base de datos
 */
export async function syncRankRoles(member, dbRank) {
  try {
    // Remover roles de rango anteriores
    const rolesToRemove = Object.values(RANK_ROLES).filter(roleId => 
      roleId && hasRole(member, roleId)
    );
    
    if (rolesToRemove.length > 0) {
      await member.roles.remove(rolesToRemove);
    }
    
    // Agregar nuevo rol de rango
    const newRoleId = RANK_ROLES[dbRank];
    if (newRoleId) {
      await member.roles.add(newRoleId);
      return true;
    }
    
    return false;
  } catch (error) {
    console.error('Error sincronizando roles:', error);
    return false;
  }
}

/**
 * Verifica si el usuario puede ejecutar un comando
 */
export function canExecuteCommand(member, requiredPermission) {
  switch (requiredPermission) {
    case 'ADMIN':
      return isAdmin(member);
    case 'MODERATOR':
      return isModerator(member);
    case 'SUPERVISOR':
      return hasMinimumRank(member, 'Sargento');
    case 'OFFICER':
      return getUserRank(member) !== null;
    default:
      return true; // Comandos públicos
  }
}

export default {
  RANK_ROLES,
  RANK_HIERARCHY,
  hasRole,
  isAdmin,
  isModerator,
  hasMinimumRank,
  getUserRank,
  syncRankRoles,
  canExecuteCommand,
};
