import { Injectable } from '@nestjs/common';
import * as fs from 'fs';
import { parse } from 'dotenv';
import * as path from 'path';

@Injectable()
export class ConfigService {
    private readonly envConfig: { [key: string]: string };

    constructor() {
        const env = process.env.NODE_ENV || 'development';

        // Ruta al archivo .env desde la raíz del proyecto
        const envFilePath = path.join(process.cwd(), `.env.${env}`);
        console.log('Existe:', fs.existsSync(envFilePath));

        if (!fs.existsSync(envFilePath)) {
            throw new Error(`No se encontró el archivo: .env.${env}`);
        }

        this.envConfig = parse(fs.readFileSync(envFilePath));
    }

    get(key: string): string {
        const value = this.envConfig[key];
        if (!value) {
            throw new Error(`La variable de entorno '${key}' no existe.`);
        }
        return value;
    }
}