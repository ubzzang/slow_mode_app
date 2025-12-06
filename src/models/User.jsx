export default class User {
  constructor(username, password, name, level = 1) {
    this.username = username;
    this.password = password;
    this.name = name;
    this.level = level
  }
}