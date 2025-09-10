import {ICompany} from "@/models/user-models/CompanyModel";
import {IAddress} from "@/models/user-models/AddressModel";
import {SearchParams} from "next/dist/server/request/search-params";

export interface IUser {
  id: number;
  name: string;
  username: string;
  email: string;
  address: IAddress;
  phone: string;
  website: string;
  company: ICompany;
}
