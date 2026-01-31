import bcrypt from "bcryptjs";

/* Convert plain password → hashed password*/
export const hashPassword = async (password) => {
  const salt = await bcrypt.genSalt(10);

  const hash = await bcrypt.hash(password, salt);

  return hash;
};

/*Compare entered password with DB password*/
export const comparePassword = async (
  password,
  hashedPassword
) => {
  return await bcrypt.compare(password, hashedPassword);
};
