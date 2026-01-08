(() => {
  type Gender = "M" | "F";
  class Person {
    public name: string;
    public gender: Gender;

    constructor(name: string, gender: Gender) {
      this.name = name;
      this.gender = gender;
    }
  }

  class User extends Person {
    constructor(
      public rol: string,
      public email: string,
      name: string,
      gender: Gender
    ) {
      super(name, gender);
    }

    checkCredentials() {
      return true;
    }
  }

  class UserSettings extends User {
    constructor(
      public workDirectory: string,
      public lastOpenForder: string,
      name: string,
      gender: Gender,
      rol: string, 
      email: string
    ) {
      super(rol, email, name, gender);
    }
  }

  const userSettings = new UserSettings(
    '//',
    'today',
    'Daniela',
    'F',
    'Admin',
    'Daniela'
  )

  console.log(userSettings)
})();
