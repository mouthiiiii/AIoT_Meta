import { mockPostBatchUpload } from "../mock/server";

export const postBatchUpload = (formData: FormData) => {
  return mockPostBatchUpload(formData);
};
