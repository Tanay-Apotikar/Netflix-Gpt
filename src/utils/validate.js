export const checkValidData = (email, password, name) => {
  const isEmailValid = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(
    email,
  );
  const isPasswordValid =
    /(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{6,}$/.test(password);
  const isNameValid = /^[A-Za-z]+(?:\s[A-Za-z]+)*$/.test(name);

  if (!isNameValid) return "Name is not valid";
  if (!isEmailValid) return "Email ID is not valid";
  
  if (!/[A-Z]/.test(password)) {
    return "Password should contain at least one capital letter";
  }

  if (!/[a-z]/.test(password)) {
    return "Password should contain at least one small letter";
  }

  if (!/\d/.test(password)) {
    return "Password should contain Numeric value";
  }

  if (!/[^A-Za-z0-9]/.test(password)) {
    return "Password should contain a special symbol";
  }

  if (password.length < 6) {
    return "Password should be at least 6 characters long";
  }

  return null;
};
