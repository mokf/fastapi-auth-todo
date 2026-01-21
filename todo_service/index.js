const express = require('express');
const axios = require('axios');
const { Sequelize, DataTypes } = require('sequelize');
const sequelize = require('./database');

const app = express();
app.use(express.json());

const PORT = 8000;
const AUTH_SERVICE_URL = process.env.AUTH_SERVICE_URL || 'http://auth_service:8000';

const Task = sequelize.define('Task', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false
  },
  description: {
    type: DataTypes.STRING
  },
  status: {
    type: DataTypes.STRING,
    defaultValue: 'todo'
  },
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
}, {
  tableName: 'tasks',
  timestamps: false
});

sequelize.sync({ alter: true }).then(() => {
  console.log("Database synced");
});

const authMiddleware = async (req, res, next) => {
  const authHeader = req.headers['authorization'];

  if (!authHeader) {
    return res.status(401).json({ detail: "Missing Authorization Header" });
  }

  const token = authHeader.split(' ')[1];

  if (!token) {
      return res.status(401).json({ detail: "Invalid Token Format" });
  }

  try {
    const response = await axios.get(`${AUTH_SERVICE_URL}/me`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });

    req.user_id = response.data.id;
    next();
  } catch (error) {
    console.error("Auth Error:", error.message);
    return res.status(401).json({ detail: "Unauthorized / Invalid Token" });
  }
};


app.post('/tasks', authMiddleware, async (req, res) => {
  try {
    const { title, description } = req.body;
    const newTask = await Task.create({
      title,
      description,
      user_id: req.user_id
    });
    res.json(newTask);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/tasks', authMiddleware, async (req, res) => {
  try {
    const tasks = await Task.findAll({
      where: { user_id: req.user_id }
    });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
module.exports = { app, sequelize };

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Todo Service (Node.js) running on port ${PORT}`);
  });
}