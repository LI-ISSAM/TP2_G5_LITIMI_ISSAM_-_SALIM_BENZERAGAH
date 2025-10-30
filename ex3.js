function sayHello(name) {
  return `Bonjour ${name}`; // Fonction classique qui retourne une chaîne
}

const sayHelloArrow = (name) => `Bonjour ${name}`; // Fonction fléchée qui fait la même chose

console.log(sayHello("issam")); // Affiche "Bonjour issam"
console.log(sayHelloArrow("salim")); // Affiche "Bonjour salim"
