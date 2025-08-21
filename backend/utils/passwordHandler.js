import bcrypt from "bcrypt";

const hashPassword = async (password) => {
  const saltRounds = 10;
  const salt = await bcrypt.genSalt(saltRounds);
  const hashed = await bcrypt.hash(password, salt);

  return hashed;
};

const matchPassword = async (password, candidatePassword) => {
  const valid = await bcrypt.compare(password, candidatePassword);
  if (!valid) {
    const err = new Error();
    err.code = "INV_CRED";
    throw err;
  }
};

export { hashPassword, matchPassword };
