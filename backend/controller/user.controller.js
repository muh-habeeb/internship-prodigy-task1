import isValidEmail from "./utils/emailValidator.js";

let users = [
  {
    uuid: 1,
    name: "Black Panther",
    email: "panther@g.com",
    age: 30,
  },
  {
    uuid: 2,
    name: "Thor",
    email: "thor@g.com",
    age: 122,
  },
  {
    uuid: 3,
    name: "Iron Man",
    email: "ironman@g.com",
    age: 45,
  },
];
/**
|--------------------------------------------------
| function to get the user data by uuid
|--------------------------------------------------
*/

export const getAllUsers = (req, res) => {
  res.status(200).json({
    message: "All users Data",
    users,
  });
};
export const getUser = (req, res) => {
  const userId = parseInt(req.params.id); //get the user id from request params
  //check if userId is valid number
  if (!userId || isNaN(userId)) {
    return res.status(400).json("Invalid user ID");
  }
  //search for user by uuid
  for (let user of users) {
    //compare uuid
    if (user.uuid === userId) {
      //if user found
      return res.status(200).json(user);
    }
  }
  //if user not found
  return res.status(404).send("User not found");
};

/**
|--------------------------------------------------
| function to create new userData
|--------------------------------------------------
*/

export const createUser = (req, res) => {
  //get the data from body

  const userData = req.body;
  // define uuid by the current userdata size + 1
  let uuid = users.length + 1;
  // validate email format
  const email = userData.email;
  const age = parseInt(userData.age, 10);
  console.log(userData);
  
  if (isValidEmail(email) === false) {
    return res.status(400).json({ error: "Invalid email format" });
  }
  //check for user existnance
  if (users.find((user) => user.email === email)) {
    return res.status(400).json({ error: "Email already exists" });
  }
  //  add the new user data obj to users array by uuid and spreading userData
  users.push({ uuid, ...userData, age });

  res.status(201).json({
    message: "User created successfully",
    user: { uuid, ...userData },
  });
};

/**
|--------------------------------------------------
| function to update user data
|--------------------------------------------------
*/
export const updateUser = (req, res) => {
  const userId = parseInt(req.params.id);
  const updatedData = req.body;

  if (!userId || isNaN(userId)) {
    return res.status(400).json("Invalid user ID");
  }

  const email = updatedData.email;
  if (isValidEmail(email) === false) {
    return res.status(400).json({ error: "Invalid email format" });
  }

  for (const user of users) {
    if (user.uuid === userId) {
      // Update user properties here
      Object.assign(user, updatedData);
      return res.status(200).json({
        message: "User updated successfully",
        user: user,
      });
    }
  }
  return res.status(404).json("User not found");
};

/**
|--------------------------------------------------
| function to delete a user 
|--------------------------------------------------
*/

export const deleteUser = (req, res) => {
  //get the userId from req params
  const userId = parseInt(req.params.id);
  //check if userId is valid number
  if (!userId || isNaN(userId)) {
    return res.status(400).json("Invalid user ID");
  }
  //search for the user by uuid
  for (const user of users) {
    //compare uuid
    if (user.uuid === userId) {
      //if user found, delete the user from users array (byy filtering out the user with the given uuid)
      users = users.filter((user) => user.uuid !== userId);
      return res
        .status(200)
        .json({ message: "User deleted successfully", users });
    }
  }

  return res.status(404).json({ error: "User not found" });
};
