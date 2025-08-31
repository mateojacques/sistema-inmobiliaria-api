/**
 * is-owner policy
 */

export default async (policyContext, config, { strapi }) => {
  const user = policyContext.state.user;
  const { id } = policyContext.params;
  
  if (!user || !id) return true;
  
  const isAdmin = user.role.name === "Administrador";
  if (isAdmin) return true;
  
  // Si no es admin, comprobar si es el dueño
  const properties = await strapi.entityService.findMany('api::property.property', {
    filters: { documentId: id },
    populate: ['owner_user'],
    limit: 1,
  });
  
  const property = properties[0];

  if (!property) return false;

  return property.owner_user?.id === user.id;
};
