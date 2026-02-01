const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const PaymentStatus = sequelize.define(
    "PaymentStatus",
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
      week_start: {
        type: DataTypes.DATEONLY,
        allowNull: false,
      },
      amount: {
        type: DataTypes.DECIMAL(12, 2),
        allowNull: false,
        defaultValue: 0,
      },
      status: {
        type: DataTypes.ENUM("pending", "paid", "failed"),
        defaultValue: "pending",
      },
      paid_at: {
        type: DataTypes.DATE,
        allowNull: true,
      },
    },
    {
      tableName: "payment_statuses",
      timestamps: true,
      indexes: [
        {
          fields: ["driver_id"],
        },
        {
          fields: ["week_start"],
        },
        {
          fields: ["status"],
        },
      ],
    }
  );

  return PaymentStatus;
};
