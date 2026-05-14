import type {Category} from './components/UserForm/UserForm.tsx'

export interface User {
    id: string;
    name: string;
    email: string;
    isActive: boolean;
    category: Category;
}

export interface UserMutation {
    name: string;
    email: string;
    isActive: boolean;
    category: Category;
}