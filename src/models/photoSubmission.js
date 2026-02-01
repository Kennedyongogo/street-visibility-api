const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const PhotoSubmission = sequelize.define(
    "PhotoSubmission",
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
      trip_id: {
        type: DataTypes.UUID,
        allowNull: true,
      },
      image_url: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      captured_at: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      latitude: {
        type: DataTypes.DECIMAL(10, 7),
        allowNull: true,
      },
      longitude: {
        type: DataTypes.DECIMAL(10, 7),
        allowNull: true,
      },
      status: {
        type: DataTypes.ENUM("pending", "approved", "rejected"),
        defaultValue: "pending",
      },
    },
    {
      tableName: "photo_submissions",
      timestamps: true,
      indexes: [
        {
          fields: ["driver_id"],
        },
        {
          fields: ["status"],
        },
        {
          fields: ["captured_at"],
        },
      ],
    }
  );

  return PhotoSubmission;
};
