export default class UserModel {
  constructor(id, name, email, password) {
    this.id = Number(id);
    this.name = name;
    this.email = email;
    this.password = password;
  }

  static register(userData) {
    const emailAlreadyExists = users.some(
      (user) => user.email === userData.email
    );

    if (emailAlreadyExists) {
      return false;
    }

    const user = new UserModel(
      getNextUserId(),
      userData.name,
      userData.email,
      userData.password
    );

    users.push(user);
    return true;
  }

  static verify(userData) {
    return users.find(
      (user) =>
        user.email === userData.email && user.password === userData.password
    );
  }
}

function getNextUserId() {
  if (users.length === 0) {
    return 1;
  }

  return Math.max(...users.map((user) => user.id)) + 1;
}

const users = [
  new UserModel(1, 'Bibek', 'bibek@gmail.com', '1234'),
  new UserModel(2, 'Mallika', 'mallika@gmail.com', '1234'),
];
