const User = require("../models/user.js");
const bcrypt = require("bcrypt");

let home = (req, res) => {
  res.render("home.ejs", { user: req.session.user });
};
const showSignUpForm = (req, res) => {
  res.render("auth/sign-up.ejs", { title: "Sign Up" });
};
const signUp = async (req, res) => {
  const userInDatabase = await User.findOne({ username: req.body.username });

  if (userInDatabase) {
    return res.send("Username already taken.");
  }
  if (req.body.password !== req.body.confirmPassword) {
    return res.send("Password and Confirm Password must match");
  }
  const hashedPassword = bcrypt.hashSync(req.body.password, 10);
  req.body.password = hashedPassword;
  const user = await User.create(req.body);
  res.send(`Thanks for signing up ${user.username}`);
};
const showSignInForm = (req, res) => {
  res.render("auth/sign-in.ejs", { title: "Sign In" });
};
const signIn = async (req, res) => {
  const userInDatabase = await User.findOne({ username: req.body.username });
  if (!userInDatabase) {
    return res.send("Login failed. Please try again.");
  }
  const validPassword = bcrypt.compareSync(
    req.body.password,
    userInDatabase.password,
  );
  if (!validPassword) {
    return res.send("Login failed. Please try again.");
  }

req.session.user = {
  username: userInDatabase.username,
};

req.session.save(() => {
  res.redirect("/");
});

  };


const signOut = (req, res) => {
  req.session.destroy();
  res.redirect("/");
};


const showDashboard = (req, res) => {
    res.render('dashboard.ejs', {
        user: req.session.user
    })
}

const passUserToView = (req, res, next) => {
    res.locals.user = req.session.user ? req.session.user : null
    next()
}

module.exports = passUserToView



module.exports = { home, showSignUpForm, signUp, showSignInForm, signIn, signOut, showDashboard };