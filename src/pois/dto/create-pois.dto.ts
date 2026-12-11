import { IsInt, IsNumber, isNumber, IsPositive, IsString, Max, Min, MinLength } from "class-validator";

export class CreatePoisDto {

    @IsString()
    @MinLength(3)
    name:string;

    @IsInt()
    typeId:number;

    @IsInt()
    townId:number;

    @IsNumber()
    @Min(-90)
    @Max(90)
    latitude:number;

    @Min(-180)
    @Max(180)
    @IsNumber()
    longitude:number; 
}
