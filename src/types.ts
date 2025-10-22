export interface User {
  _id?: string;
  profilePhotoUrl?: string;
  firstName?: string;
  lastName?: string;
  dob?: string | Date;
  gender?: string;
  bloodGroup?: string;
  email?: string;
  fatherName?: string;
  motherName?: string;
  phoneNumber?: string;
  role?: string;
  marriedStatus?:string;
  department?:string;
  disabled ?:string;
}

export interface LoginI {
  email: string;
  password: string;
}

export interface SignupI {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  role: string;
  secretKey?: string;
  profileImage: File | null ; 
}

export enum Department {
  IT = "IT",
  HR="HR",
  DEVELOPMENT="development",
  MARKETING="marketing",
}

export enum BloodGroup {
  APos = "A+",
  ANeg = "A-",
  BPos = "B+",
  BNeg = "B-",
  ABPos = "AB+",
  ABNeg = "AB-",
  OPos = "O+",
  ONeg = "O-",
}

export enum Gender {
  Male = "Male",
  Female = "Female",
  Other = "Other",
}

export enum marriedStatus {
  unmarried="unmarried",
  married="married",
}

export enum Role {
  User = "user",
  Admin = "admin",
  superAdmin = "superAdmin",
}

export enum Disabled {
  yes="yes",
  no="no",
}
