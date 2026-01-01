export type Request = {
  id: number;
  title: string;
  description: string;
  status: "draft" | "pending" | "approved" | "rejected";
  createdAt: string;
  _count: {
    attachments: number;
  };
};
