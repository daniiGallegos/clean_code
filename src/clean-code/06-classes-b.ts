(() => {
  type Gender = "M" | "F";

  interface PersonProps {
    name: string;
    gender: Gender;
  }

  class Person {
    public name: string;
    public gender: Gender;

    constructor({ name, gender }: PersonProps) {
      this.name = name;
      this.gender = gender;
    }
  }

  interface UserProps {
    rol: string;
    email: string;
    name: string;
    gender: Gender;
  }

  class User extends Person {
    public rol: string;
    public email: string;
    constructor({ rol, email, name, gender }: UserProps) {
      super({ name, gender });
      this.rol = rol;
      this.email = email;
    }

    checkCredentials() {
      return true;
    }
  }

  interface UserSettingsProps {
    workDirectory: string;
    lastOpenForder: string;
    rol: string;
    email: string;
    name: string;
    gender: Gender;
  }

  class UserSettings extends User {
    public workDirectory: string;
    public lastOpenForder: string;

    constructor({
      workDirectory,
      lastOpenForder,
      name,
      gender,
      rol,
      email,
    }: UserSettingsProps) {
      super({ rol, email, name, gender });
      this.workDirectory = workDirectory;
      this.lastOpenForder = lastOpenForder;
    }
  }

  const userSettings = new UserSettings({
    workDirectory: "//",
    lastOpenForder: "today",
    name: "Daniela",
    gender: "F",
    rol: "Admin",
    email: "Daniela",
  });

  console.log(userSettings);
})();
