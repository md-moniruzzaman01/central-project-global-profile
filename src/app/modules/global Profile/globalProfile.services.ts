import { GlobalProfile } from "./globalProfile.model";

const getAllItems = async (
) => {
  const result = await GlobalProfile.find({});
  return result;
};

export const GlobalService = {
  getAllItems,
};
