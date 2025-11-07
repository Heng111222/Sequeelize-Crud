const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Student = sequelize.define('student', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true // auto-increment
  },
  image: {
    type: DataTypes.STRING, // store image URL or path
    allowNull: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  sex: {
    type: DataTypes.ENUM('Male', 'Female', 'Other'), // optional enum
    allowNull: false
  },
  age: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  address: {
    type: DataTypes.STRING,
    allowNull: true
  },
  dob: {
    type: DataTypes.DATEONLY, // only date, no time
    allowNull: true
  },
  email: {
    type: DataTypes.STRING,
    allowNull: true,
          validate: {
        isEmail: true,       // checks email format
      },
  }
}, {
  tableName: 'student',
  timestamps: true
});

module.exports = Student;


