const User = require("../auth/authModel");

const findUserByEmail = async (email) => {
   return User.findOne({
      where: { email }
   });
};

const createUser = async (data) => {
   return User.create(data);
};

module.exports = {
   findUserByEmail,
   createUser
};