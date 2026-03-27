export interface UserRole {
    id: string;
    name: string;
}       

export type UserRoleValue = string | UserRole;

export interface User{
    id: string;
    name: string;
    email: string;
    active: boolean;
    roleIds?: string[];
}

export interface UsersResponse {
    ok: boolean;
    items: User[];
    nextCursor: string | null;
}