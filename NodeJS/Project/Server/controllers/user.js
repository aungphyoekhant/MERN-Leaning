let users = [
  {
    name: "Mg Mg",
    age: 20,
    salary: 2000,
    isSingle: true,
  },
  {
    name: "Soe Soe",
    age: 21,
    salary: 9000,
    isSingle: false,
  },
  {
    name: "Moe Moe",
    age: 22,
    salary: 3000,
    isSingle: true,
  },
  {
    name: "Aung Aung",
    age: 23,
    salary: 4000,
    isSingle: true,
  },
  {
    name: "Su Su",
    age: 24,
    salary: 6000,
    isSingle: false,
  },
];

const all = (req, res) => {
  res.json({ con: true, msg: "All user", result: users });
};

const add = (req, res) => {
  let newUser = req.body;
  users.push(newUser);
  res.json({ con: true, msg: "New user added", result: newUser });
};

const modify = (req, res, next) => {
  let name = req.params.name;
  let salary = req.body.salary;
  let nameUser = users.find((s) => s.name === name);
  if (nameUser) {
    nameUser.salary = salary;
    res.json({ con: true, msg: "All user", result: nameUser });
  } else {
    next(new Error("No user with that name"));
  }
};

const drop = (req, res, next) => {
  let name = req.params.name;
  let foundUser = users.find((s) => s.name === name);
  if (foundUser) {
    users = users.filter((s) => s.name != name);
    res.json({ con: true, msg: "All user", result: users });
  } else {
    next(new Error("No user with that name"));
  }
};

module.exports = {
  all,
  add,
  modify,
  drop,
};
