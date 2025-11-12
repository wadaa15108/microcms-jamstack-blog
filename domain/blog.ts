export type Blog = {
  id: string;
  title: string;
  image: {
    url: string;
    height: number;
    width: number;
  };
  body: string;
  category: {
    id: string;
    name: string;
  };
  createdAt: string;
  publishedAt: string;
};

export type Category = {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  revisedAt: string;
};
