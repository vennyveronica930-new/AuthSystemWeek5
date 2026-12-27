
export const validateEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

export const validateLoginPassword = (password) => {
  return password.length >= 6;
};

export const validateName = (name) => {
  const regex = /^[a-zA-Z\s]+$/;
  return name.trim().length >= 3 && regex.test(name);
};

export const validateRegisterPassword = (password) => {
  return (
    password.length >= 8 &&
    /[A-Z]/.test(password) &&
    /[0-9]/.test(password)
  );
};

export const validateConfirmPassword = (password, confirmPassword) => {
  return password === confirmPassword && confirmPassword.length > 0;
};
