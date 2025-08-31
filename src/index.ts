import type { Core } from "@strapi/strapi";
import { v4 as uuidv4 } from "uuid";

export default {
  /**
   * An asynchronous register function that runs before
   * your application is initialized.
   *
   * This gives you an opportunity to extend code.
   */
  register(/* { strapi }: { strapi: Core.Strapi } */) {},

  /**
   * An asynchronous bootstrap function that runs before
   * your application gets started.
   *
   * This gives you an opportunity to set up your data model,
   * run jobs, or perform some special logic.
   */
  bootstrap({ strapi }: { strapi: Core.Strapi }) {
    strapi.db.lifecycles.subscribe({
      models: ["plugin::users-permissions.user"],

      async afterCreate(event: any) {
        const { result } = event;
        const userId = result.id;
        const userEmail = result.email;

        const defaultRole = await strapi.db
          .query("plugin::users-permissions.role")
          .findOne({
            where: { type: "administrador" },
          });

        const invitation = await strapi.db
          .query("api::invitation.invitation")
          .findOne({
            where: { email: userEmail },
          });

        const entityName = "plugin::users-permissions.user";
        if (defaultRole) {
          await strapi.entityService.update(entityName, userId, {
            data: {
              role: invitation?.role_id || defaultRole.id,
            },
          });
        }
      },
    });

    strapi.db.lifecycles.subscribe({
      models: ["api::invitation.invitation"],

      async beforeCreate(event: any) {
        const {
          params: { data },
        } = event;

        if (!data?.token) {
          data.token = uuidv4();
        }
      },

      async afterCreate(event) {
        const { result } = event;

        const token = result.token;
        const email = result.email;
        const id = result.id;

        if (!email || !token || result.emailSent) return;

        const frontendUrl = process.env.FRONTEND_URL;

        try {
          await strapi
            .plugin("email")
            .service("email")
            .send({
              to: email,
              subject: `Has sido invitado a ${process.env.AGENCY_NAME} `,
              html: `
              <!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Invitación - ${process.env.AGENCY_NAME}</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      background-color: #f9f9f9;
      color: #333;
      margin: 0;
      padding: 0;
    }
    .container {
      max-width: 600px;
      margin: 40px auto;
      background-color: #ffffff;
      border-radius: 8px;
      box-shadow: 0 0 10px rgba(0, 0, 0, 0.05);
      padding: 40px;
      text-align: center;
    }
    h1 {
      color: #b4002d;
    }
    p {
      font-size: 16px;
      line-height: 1.5;
      margin-bottom: 24px;
    }
    .button {
      display: inline-block;
      padding: 14px 24px;
      background-color: #b4002d;
      color: #ffffff;
      text-decoration: none;
      border-radius: 6px;
      font-size: 16px;
      margin-top: 20px;
    }
    .footer-img {
      margin-bottom: 40px;
    }
  </style>
</head>
<body>
  <div class="container">
  <div class="footer-img">
    <img src=${process.env.LOGO_URL} alt=${process.env.AGENCY_NAME} style="max-width: 200px;" />
  </div>
    <h1>¡Te damos la bienvenida a ${process.env.AGENCY_NAME}! 🏡</h1>
    <p>
      Has sido invitado a unirte a nuestra plataforma, donde podrás gestionar propiedades,
      coordinar visitas y colaborar con tu equipo de manera simple y eficiente.
    </p>
    <a href="${frontendUrl}/signup?token=${token}" class="button">Registrarme ahora</a>
    <p style="font-size: 14px; color: #888; margin-top: 32px;">
      Si no esperabas esta invitación, podés ignorar este mensaje sin problema.
    </p>
  </div>
</body>
</html>
            `,
            });

          await strapi.entityService.update("api::invitation.invitation", id, {
            data: { emailSent: true },
          });

          strapi.log.info(`Invitación enviada a ${email}`);
        } catch (err) {
          strapi.log.error("Error enviando email de invitación:", {
            message: err.message,
            stack: err.stack,
            response: err?.response,
            code: err?.code,
            details: err,
          });
        }
      },
    });

    // Limpiar array de imágenes luego de cambiar el tipo de propiedad
    strapi.db.lifecycles.subscribe({
      models: ["api::property.property"],

      async beforeUpdate(event) {
        const { data, where } = event.params;

        // Si no se está actualizando el property_type, no hacemos nada
        if (!data.property_type) return;

        // Obtener la propiedad actual en base al id pasado en where
        const existingProperty = await strapi.db
          .query("api::property.property")
          .findOne({
            where,
            select: ["property_type"],
          });

        if (!existingProperty) return;

        // Comparar el property_type actual con el nuevo
        if (existingProperty.property_type !== data.property_type) {
          // Borrar el contenido de room_pictures
          data.room_pictures = [];
        }
      },
    });
  },
};
