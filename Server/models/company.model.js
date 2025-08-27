const mongoose = require("mongoose");
const { Schema } = mongoose;

const companySchema = new Schema(
  {
    companyName: {
      type: String,
      required: [true, "Company name is required."],
      trim: true,
      unique: true,
    },
    description: {
      type: String,
      required: [true, "Company description is required."],
    },
    website: {
      type: String,
      trim: true,
    },
    logo: {
      type: String,
      required: [true, "Company logo is required."],
    },
    employer: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Employer is required."],
    },
  },
  {
    timestamps: true,
  }
);
const Company = mongoose.model("Company", companySchema);
module.exports = Company;
