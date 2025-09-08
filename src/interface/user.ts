export interface User {
    id: number;
    name: string;
    lastName: string;
    identification: string;
    email: string;
    password: string;
    photo: string;
    birthday: string;
    role: "user" | "admin" | "moderator";
    createdAt: string;
    updatedAt: string;
}