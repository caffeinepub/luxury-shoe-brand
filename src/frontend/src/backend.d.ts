import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Shoe {
    name: string;
    description: string;
    sizes: Array<bigint>;
    imageUrl: string;
    price: number;
}
export enum Order {
    less = "less",
    equal = "equal",
    greater = "greater"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addFeaturedShoe(name: string): Promise<void>;
    addShoe(name: string, description: string, price: number, sizes: Array<bigint>, imageUrl: string): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    compareShoes(shoeName1: string, shoeName2: string): Promise<Order>;
    getAllShoes(): Promise<Array<Shoe>>;
    getCallerUserRole(): Promise<UserRole>;
    getFeaturedShoes(): Promise<Array<string>>;
    isCallerAdmin(): Promise<boolean>;
    placeOrder(shoeNames: Array<string>): Promise<void>;
    removeFeaturedShoe(name: string): Promise<void>;
}
