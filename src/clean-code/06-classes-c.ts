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
  }

  class User {
    public rol: string;
    public email: string;
    constructor({ rol, email }: UserProps) {
      this.rol = rol;
      this.email = email;
    }

    checkCredentials() {
      return true;
    }
  }

  interface SettingsProps {
    workDirectory: string;
    lastOpenForder: string;
  }

  class Settings {
    public workDirectory: string;
    public lastOpenForder: string;

    constructor({ workDirectory, lastOpenForder }: SettingsProps) {
      this.workDirectory = workDirectory;
      this.lastOpenForder = lastOpenForder;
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

  class UserSettings {
    public user: User;
    public person: Person;
    public settings: Settings;

    constructor({
      workDirectory,
      lastOpenForder,
      rol,
      email,
      name,
      gender,
    }: UserSettingsProps) {
      this.person = new Person({name: name, gender: gender});
      this.user = new User({rol: rol, email: email})
      this.settings = new Settings({workDirectory: workDirectory, lastOpenForder: lastOpenForder})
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
