(() => {
  //* Aplicar el principio de responsabilidad única
  //* Priorizar la composición frente a la herencia

  type HtmlType = "input" | "select" | "textarea" | "radio";

  class HtmlElement {
    constructor(public id: string, public type: HtmlType) {}
  }

  class InputAttributes {
    constructor(public value: string, public placeholder: string) {}
  }

  class InputEvents {
    constructor() {}

    setFocus() {}
    getValue() {}
    isActive() {}
    removeValue() {}
  }

  //? Idea para la nueva clase InputElement
  interface InputProps {
    value: string;
    placeholder: string;
    type: HtmlType;
  }

  class InputElement{
    public htmlElement: HtmlElement;
    public inputAtt: InputAttributes;
    public inputEvent: InputEvents;

    constructor({placeholder, value, type}: InputProps){
        this.htmlElement = new HtmlElement(type, 'input');
        this.inputAtt = new InputAttributes(value, placeholder)
        this.inputEvent = new InputEvents()
    }
  }

  const nameField = new InputElement({value:"Fernando", placeholder: "Enter first name", type:"textarea"});

  console.log({ nameField });
})();
