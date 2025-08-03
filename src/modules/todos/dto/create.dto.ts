import { IsBoolean, IsDate, IsNotEmpty, IsNumber, IsOptional } from "class-validator";
import { IsString } from "class-validator";
import { Transform, Type } from "class-transformer";

class TodoBaseDto {
    
    @IsNotEmpty()
    @IsString()
    todoName: string;

    @IsOptional()
    @IsString()
    todoDescription?: string;

    @IsOptional()
    @Transform(({ value }) => {
        if (value === null || value === undefined) return null;
        const date = new Date(value);
        if (isNaN(date.getTime())) {
            throw new Error('dueDate must be a valid date format');
        }
        return date;
    })
    @Type(() => Date)
    @IsDate({ message: 'dueDate must be a valid date' })
    dueDate: Date;

    @IsOptional()
    @IsBoolean()
    todoStatus?: boolean | false;

}

export class TodoDto extends TodoBaseDto {
    @IsNotEmpty()
    @IsString()
    id: string;
    
    @IsNotEmpty()
    @IsDate()
    createdAt: Date;

    @IsNotEmpty()
    @IsDate()
    updatedAt: Date;
}

export class CreateTodoDto extends TodoBaseDto { }

export class UpdateTodoDto {
    @IsOptional()
    @IsString()
    @IsNotEmpty()
    todoName?: string;

    @IsOptional()
    @IsString()
    todoDescription?: string;

    @IsOptional()
    @Transform(({ value }) => {
        if (value === null || value === undefined) return null;
        const date = new Date(value);
        if (isNaN(date.getTime())) {
            throw new Error('dueDate must be a valid date format');
        }
        return date;
    })
    @Type(() => Date)
    @IsDate({ message: 'dueDate must be a valid date' })
    dueDate?: Date;

    @IsOptional()
    @IsBoolean()
    todoStatus?: boolean;
}

// export class CreateTodoResponseDto extends CreateTodoDto { }