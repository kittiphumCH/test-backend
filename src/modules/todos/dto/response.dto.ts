import { IsBoolean, IsDate, IsNotEmpty, IsString } from "class-validator";

export class TodoResponseDto {
    @IsNotEmpty()
    @IsString()
    id: string;

    @IsNotEmpty()
    @IsString()
    todoName: string;

    @IsNotEmpty()
    @IsString()
    todoDescription: string;

    @IsNotEmpty()
    @IsDate()
    dueDate: Date;

    @IsNotEmpty()
    @IsBoolean()
    todoStatus: boolean;

    @IsNotEmpty()
    @IsDate() 
    createdAt: Date;

    @IsNotEmpty()
    @IsDate()
    updatedAt: Date;
}