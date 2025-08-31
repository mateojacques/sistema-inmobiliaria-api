export const validatePassword = (password) => {
    if (!password) {
      throw new Error('La contraseña es requerida');
    }
  
    if (password.length < 8) {
      throw new Error('La contraseña debe tener al menos 8 caracteres');
    }
  
    if (!/[A-Z]/.test(password)) {
      throw new Error('Debe contener al menos una letra mayúscula');
    }
  
    if (!/[a-z]/.test(password)) {
      throw new Error('Debe contener al menos una letra minúscula');
    }
  
    if (!/[0-9]/.test(password)) {
      throw new Error('Debe contener al menos un número');
    }
  
    if (!/[\W_]/.test(password)) {
      throw new Error('Debe contener al menos un símbolo (por ejemplo: !@#)');
    }

    // Its a valid password.
};