import { mockGetTopicsFiles } from "../mock/server";

export const getTopicsFiles = (topic_id: string) => {
  return mockGetTopicsFiles(topic_id);
};
