const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const Trip = sequelize.define(
    "Trip",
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
      vehicle_id: {
        type: DataTypes.UUID,
        allowNull: true,
      },
      start_time: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      end_time: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      total_distance: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        defaultValue: 0,
      },
      average_speed: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        defaultValue: 0,
      },
      status: {
        type: DataTypes.ENUM("active", "completed", "cancelled"),
        defaultValue: "active",
      },
    },
    {
      tableName: "trips",
      timestamps: true,
      indexes: [
        {
          fields: ["driver_id"],
        },
        {
          fields: ["status"],
        },
        {
          fields: ["start_time"],
        },
      ],
    }
  );

  return Trip;
};
