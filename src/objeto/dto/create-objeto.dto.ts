import { IsNotEmpty } from "class-validator";
import { Objeto } from "../objeto.inteface";
import { ApiProperty } from "@nestjs/swagger";

export class CreateObjetoDto implements Objeto {
    @IsNotEmpty()
    @ApiProperty({example: 'Billetera', description: 'Nombre del objeto perdido'})
    readonly nombre!: string;
    @IsNotEmpty()
    @ApiProperty({example: 'Billetera con diseño de Spider-Man', description: 'Descripción del objeto perdido'})
    readonly descripcion!: string               ;
    @IsNotEmpty()
    @ApiProperty({example: 'Biblioteca', description: 'Lugar donde se perdió el objeto'}) 
    readonly lugar!:string;
    @IsNotEmpty()
    @ApiProperty({example: '2023-10-10', description: 'Fecha en que se perdió el objeto'})
    readonly fecha!:string;
    @IsNotEmpty()
    @ApiProperty({example: '0999999999', description: 'Contacto para contactarse con la persona que lo encontró'})
    readonly contacto!:string;
    @IsNotEmpty()
    @ApiProperty({example: 'perdido', description: 'Estado del objeto'})
    readonly estado!:string;
    @IsNotEmpty()
    @ApiProperty({example: 'Foto.png', description: 'Imagen del objeto'})
    readonly imagen!:string;
}