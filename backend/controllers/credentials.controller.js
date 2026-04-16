const express = require('express');
const router = express.Router();
const Users = require('../models/Users');


exports.signup = async (req, res) => {
   try {
      const { username, email, password } = req.body;

      const newUser = await Users.create({ username, email, password });
      res.status(201).json({ message: 'User created successfully', user: newUser });
   } catch (error) {
      console.error('Error creating user:', error);
      res.status(500).json({ error: 'Failed to create user' });
   }
}


exports.login = async (req, res) => {
   try {
      const { email, password } = req.body;
      const user = await Users.findOne({ where: { email } });

      if (!user) {
         return res.status(404).json({ error: 'User not found' });
      }
      const isPasswordValid = await bcrypt.compare(password, user.password);

      if (!isPasswordValid) {
         return res.status(401).json({ error: 'Invalid password' });
      }
      
      res.status(200).json({ message: 'Login successful', user });
   } catch (error) {
      console.error('Error during login:', error);
      res.status(500).json({ error: 'Failed to login' });
   }
}