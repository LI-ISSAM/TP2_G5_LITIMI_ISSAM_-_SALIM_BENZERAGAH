const person = {
    name: "sara",

    // Méthode classique : 'this' fait référence à l'objet 'person'
    sayHello: function() {
        console.log("Bonjour " + this.name);
    },

    // Fonction fléchée : 'this' ne crée pas son propre contexte,
    // il prend celui du scope global (window ou undefined en mode strict)
    sayHelloArrow: () => {
        console.log("Bonjour " + this.name);
    },
};

person.sayHello();      // Affiche "Bonjour sara"
person.sayHelloArrow(); // Affiche "Bonjour undefined"
