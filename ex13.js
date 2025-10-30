const settings = {
    theme : null
}

console.log(settings.theme??"light")

const user2 = {
    profile : {email: "x@t.com"}
}

console.log(user2.profile?.email)
console.log(user2.address?.city)