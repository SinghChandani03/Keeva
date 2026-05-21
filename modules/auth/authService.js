const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const authRepository = require("../auth/authRepository");

const registerService = async (body) => {
   const { name, email, password } = body;

   const existingUser =
      await authRepository.findUserByEmail(email);

   if (existingUser) {
      throw new Error("Email already exists");
   }

   const hashedPassword =
      await bcrypt.hash(password, 10);

   const user = await authRepository.createUser({
      name,
      email,
      password: hashedPassword
   });

   const token = jwt.sign(
      { userId: user.id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
   );

   return {
      user: {
         id: user.id,
         name: user.name,
         email: user.email
      },
      token
   };
};

const loginService = async (body) => {
   const { email, password } = body;

   const user =
      await authRepository.findUserByEmail(email);

   if (!user) {
      throw new Error("Invalid credentials");
   }

   const isMatch =
      await bcrypt.compare(password, user.password);

   if (!isMatch) {
      throw new Error("Invalid credentials");
   }

   const token = jwt.sign(
      { userId: user.id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
   );

   return {
      user: {
         id: user.id,
         name: user.name,
         email: user.email
      },
      token
   };
};

module.exports = {
   registerService,
   loginService
};