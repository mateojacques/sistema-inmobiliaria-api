module.exports = (plugin) => {
  const originalRegister = plugin.controllers.auth.register;

  plugin.controllers.auth.register = async (ctx) => {
    const { password } = ctx.request.body;

    if (!isSecurePassword(password)) {
      return ctx.badRequest("Password is too weak.");
    }

    return originalRegister(ctx);
  };

  return plugin;
};

// Función de validación de contraseña
function isSecurePassword(password) {
  const minLength = 8;
  const hasUpper = /[A-Z]/.test(password);
  const hasLower = /[a-z]/.test(password);
  const hasDigit = /\d/.test(password);
  const hasSymbol = /[^A-Za-z0-9]/.test(password);

  return password.length >= minLength && hasUpper && hasLower && hasDigit && hasSymbol;
}