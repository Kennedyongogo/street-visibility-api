const { sequelize } = require("../config/database");

const User = require("./user")(sequelize);
const Driver = require("./driver")(sequelize);
const Vehicle = require("./vehicle")(sequelize);
const Trip = require("./trip")(sequelize);
const LocationPoint = require("./locationPoint")(sequelize);
const PhotoSubmission = require("./photoSubmission")(sequelize);
const PaymentStatus = require("./paymentStatus")(sequelize);

const models = {
  User,
  Driver,
  Vehicle,
  Trip,
  LocationPoint,
  PhotoSubmission,
  PaymentStatus,
};

const initializeModels = async () => {
  try {
    console.log("🔄 Creating/updating tables...");
    console.log("📋 Syncing tables...");

    await User.sync({ force: false, alter: false });
    await Driver.sync({ force: false, alter: false });
    await Vehicle.sync({ force: false, alter: false });
    await Trip.sync({ force: false, alter: false });
    await LocationPoint.sync({ force: false, alter: false });
    await PhotoSubmission.sync({ force: false, alter: false });
    await PaymentStatus.sync({ force: false, alter: false });

    console.log("✅ All models synced successfully");
  } catch (error) {
    console.error("❌ Error syncing models:", error);
    console.error("❌ Error details:", {
      name: error.name,
      message: error.message,
      parent: error.parent?.message,
      original: error.original?.message,
      sql: error.sql,
    });
    throw error;
  }
};

const setupAssociations = () => {
  try {
    models.User.hasOne(models.Driver, {
      foreignKey: "user_id",
      as: "driverProfile",
    });
    models.Driver.belongsTo(models.User, {
      foreignKey: "user_id",
      as: "user",
    });

    models.Driver.hasMany(models.Vehicle, {
      foreignKey: "driver_id",
      as: "vehicles",
      onDelete: "CASCADE",
    });
    models.Vehicle.belongsTo(models.Driver, {
      foreignKey: "driver_id",
      as: "driver",
    });

    models.Driver.hasMany(models.Trip, {
      foreignKey: "driver_id",
      as: "trips",
      onDelete: "CASCADE",
    });
    models.Trip.belongsTo(models.Driver, {
      foreignKey: "driver_id",
      as: "driver",
    });

    models.Vehicle.hasMany(models.Trip, {
      foreignKey: "vehicle_id",
      as: "trips",
    });
    models.Trip.belongsTo(models.Vehicle, {
      foreignKey: "vehicle_id",
      as: "vehicle",
    });

    models.Trip.hasMany(models.LocationPoint, {
      foreignKey: "trip_id",
      as: "locationPoints",
      onDelete: "CASCADE",
    });
    models.LocationPoint.belongsTo(models.Trip, {
      foreignKey: "trip_id",
      as: "trip",
    });

    models.Driver.hasMany(models.PhotoSubmission, {
      foreignKey: "driver_id",
      as: "photoSubmissions",
      onDelete: "CASCADE",
    });
    models.PhotoSubmission.belongsTo(models.Driver, {
      foreignKey: "driver_id",
      as: "driver",
    });

    models.Trip.hasMany(models.PhotoSubmission, {
      foreignKey: "trip_id",
      as: "photoSubmissions",
    });
    models.PhotoSubmission.belongsTo(models.Trip, {
      foreignKey: "trip_id",
      as: "trip",
    });

    models.Driver.hasMany(models.PaymentStatus, {
      foreignKey: "driver_id",
      as: "paymentStatuses",
      onDelete: "CASCADE",
    });
    models.PaymentStatus.belongsTo(models.Driver, {
      foreignKey: "driver_id",
      as: "driver",
    });

    console.log("✅ All associations set up successfully");
  } catch (error) {
    console.error("❌ Error during setupAssociations:", error);
  }
};

module.exports = { ...models, initializeModels, setupAssociations, sequelize };
