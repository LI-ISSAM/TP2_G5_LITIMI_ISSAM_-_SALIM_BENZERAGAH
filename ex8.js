const user = {
    id : 1,
    name: "Ali",
    city : "Rabat"
}

const {name,city} = user;
console.log(`${name} habite à ${city}`);

const {name : fullName,...rest} = user
console.log(fullName);
console.log(rest)