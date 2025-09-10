import {IGeo} from "@/models/user-models/GeoModel";

export interface IAddress {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: IGeo;
}
