import{DataSource} from "typeorm";
import { ConfigService } from "../config/config.service";

export const databaseProviders = [
    {
        provide: 'DATABASE_CONNECTION',
        inject:[ConfigService],
        useFactory:() => {
            const dataSource= new DataSource({
                type: 'postgres',
                host: 'localhost',
                port: 5432,
                username: 'postgres',
                password: '12345',
                database: 'web'
            });
            return dataSource.initialize();
        }
    }, 
]