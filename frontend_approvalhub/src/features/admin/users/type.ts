type Department = {
  id: number;
  nama: string;
};

export type User = {
  id: number;
  dept_id: number;
  dept: Department;
  username: string;
  email: string;
  role: string;
};
