import { IsInt, IsNumber, isNumber, IsString } from "class-validator";

export class CreatePoisDto {

    @IsString()
    name:string;

    @IsInt()
    typeId:number;

    @IsInt()
    townId:number;

    @IsNumber()
    latitude:number;

    @IsNumber()
    longitude:number; 
}
