// import required modules
const EventEmitter = require("events")
const readline = require("readline")

// create objects
const e = new EventEmitter()

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
})

// count variables
let loginCount = 0
let logoutCount = 0
let purchaseCount = 0
let updateCount = 0

// events
e.on("login", (name) => {
  loginCount++
  console.log(name + " logged in")
})

e.on("logout", (name) => {
  logoutCount++
  console.log(name + " logged out")
})

e.on("purchase", (name, item) => {
  purchaseCount++
  console.log(name + " purchased " + item)
})

e.on("update", (name) => {
  updateCount++
  console.log(name + " updated profile")
})

e.on("summary", () => {
  console.log("\nEvent Summary")
  console.log("Login:", loginCount)
  console.log("Logout:", logoutCount)
  console.log("Purchase:", purchaseCount)
  console.log("Update:", updateCount)
  rl.close()
})

// take input
rl.question("Enter event (login/logout/purchase/update/summary): ", (event) => {
  if (event === "login") {
    rl.question("Enter name: ", (name) => {
      e.emit("login", name)
      e.emit("summary")
    })
  }

  else if (event === "logout") {
    rl.question("Enter name: ", (name) => {
      e.emit("logout", name)
      e.emit("summary")
    })
  }

  else if (event === "purchase") {
    rl.question("Enter name: ", (name) => {
      rl.question("Enter item: ", (item) => {
        e.emit("purchase", name, item)
        e.emit("summary")
      })
    })
  }

  else if (event === "update") {
    rl.question("Enter name: ", (name) => {
      e.emit("update", name)
      e.emit("summary")
    })
  }

  else if (event === "summary") {
    e.emit("summary")
  }

  else {
    console.log("Invalid event")
    rl.close()
  }
})
