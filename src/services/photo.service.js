const { PhotoSubmission } = require("../models");

const createSubmission = async (data) => {
  return PhotoSubmission.create(data);
};

module.exports = {
  createSubmission,
};
