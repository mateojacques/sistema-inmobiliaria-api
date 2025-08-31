/**
 * is-admin policy
 */

export default async (policyContext, config, { strapi }) => {
  const user = policyContext.state.user;
  return user.role.name === "Administrador";
};
