app.get("/", (req, res) => {
  res.send("Welcome From Server...");
});

app.get("/users", (req, res) => {
  res.json({ con: true, msg: "All Staff", result: staff });
});

// POST =>
app.post("/user", (req, res) => {
  let newUser = req.body;
  staff.push(newUser);
  res.json({ con: true, msg: "New User Added!", result: staff });
});

// GET => user/:name
app.get("/user/:name", (req, res, next) => {
  let name = req.params.name;
  let age = req.params.age;
  let user = staff.find((s) => s.name === name);
  //   res.json({ con: true, msg: "Found User", result: { name, age } });
  if (user) {
    res.json({ con: true, msg: "Found User", result: user });
  } else {
    next(new Error("No User with that name"));
  }
});

// PATCH, Params
app.patch("/user/:name/:salary", (req, res, next) => {
  let name = req.params.name;
  let salary = Number(req.params.salary);

  let findUser = staff.find((s) => s.name === name);
  if (findUser) {
    findUser.salary = salary;
    res.json({ con: true, msg: "Salary Update", result: findUser });
  } else {
    next(new Error("No User With that name"));
  }
});

// PATCH req =>  BODY,
app.patch("/user", (req, res, next) => {
  let name = req.body.name;
  let salary = Number(req.body.salary);

  let findUser = staff.find((s) => s.name === name);
  if (findUser) {
    findUser.salary = salary;
    res.json({ con: true, msg: "Salary Update", result: findUser });
  } else {
    next(new Error("No User With that name"));
  }
});

//Delete => Params
app.delete("/user/:name", (req, res, next) => {
  let name = req.params.name;
  let foundUser = staff.find((s) => s.name === name);

  if (foundUser) {
    staff = staff.filter((s) => s.name != foundUser.name);
    res.json({ con: true, msg: "Delete", result: foundUser });
  } else {
    next(new Error("No user with that name"));
  }
});

// If you wanna user name is only,and total Salary, Map, Reduce
app.get("/users/names", (req, res) => {
  // Map
  let names = staff.map((s) => s.name);
  // Reduce
  let totalSalary = staff.reduce((total, s) => total + s.salary, 0);
  res.json({ con: true, msg: "All Staff user", result: { total: totalSalary } });
});

//Route =>
app
  .route("/users")
  .get((req, res) => res.json({ con: true, msg: "All user", result: staff }))
  .post((req, res) => {
    staff.push(req.body);
    res.json({ con: true, msg: "New User Add", result: staff });
  })
  .patch((req, res) => {
    let name = req.body.name;
    let salary = req.body.salary;

    let foundUser = staff.find((s) => s.name === name);
    if (foundUser) {
      foundUser.salary = salary;
      res.json({ con: true, msg: "All user", result: staff });
    } else {
      next(new Error("No found user"));
    }
  });
