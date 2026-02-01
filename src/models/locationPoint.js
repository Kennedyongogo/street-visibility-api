const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const LocationPoint = sequelize.define(
    "LocationPoint",
    {
      id: {
        type: DataTypes.UUID,
        primaryKey: true,
        defaultValue: DataTypes.UUIDV4,
      },
      trip_id: {
        type: DataTypes.UUID,
        allowNull: false,
      },
      latitude: {
        type: DataTypes.DECIMAL(10, 7),
        allowNull: false,
      },
      longitude: {
        type: DataTypes.DECIMAL(10, 7),
        allowNull: false,
      },
      speed: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: true,
      },
      recorded_at: {
        type: DataTypes.DATE,
        allowNull: false,
      },
    },
    {
      tableName: "location_points",
      timestamps: true,
      indexes: [
        {
          fields: ["trip_id"],
        },
        {
          fields: ["recorded_at"],
        },
      ],
    }
  );

  return LocationPoint;
};
