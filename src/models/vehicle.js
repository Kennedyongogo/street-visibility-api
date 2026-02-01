const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const Vehicle = sequelize.define(
    "Vehicle",
    {
      id: {
        type: DataTypes.UUID,
        primaryKey: true,
        defaultValue: DataTypes.UUIDV4,
      },
      driver_id: {
        type: DataTypes.UUID,
        allowNull: false,
      },
      plate_number: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
      make: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      model: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      color: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      year: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      is_active: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
      },
    },
    {
      tableName: "vehicles",
      timestamps: true,
      indexes: [
        {
          fields: ["driver_id"],
        },
        {
          fields: ["plate_number"],
        },
        {
          fields: ["is_active"],
        },
      ],
    }
  );

  return Vehicle;
};
