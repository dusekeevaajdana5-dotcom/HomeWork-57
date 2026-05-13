export interface User {
    id: string;
    name: string;
    email: string;
    isAktive: boolean;
}
export interface UserMutation {
    name: string;
    email: string;
    isAktive: boolean;
}