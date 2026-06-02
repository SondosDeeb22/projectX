// ====================================================================
//? Importing 
// ====================================================================

import { ConfigService } from '@nestjs/config';
import { TypeOrmModuleOptions } from '@nestjs/typeorm';

// ====================================================================
export const getTypeOrmConfig = (configService: ConfigService): TypeOrmModuleOptions => ({
    type: 'mysql',
    host: configService.get<string>('DB_HOST', 'localhost'),
    port: configService.get<number>('DB_PORT', 3306),
    username: configService.get<string>('DB_USERNAME', 'root'),
    password: configService.get<string>('DB_PASSWORD', '123'),
    database: configService.get<string>('DB_DATABASE', 'x'),

    autoLoadEntities: true,

    synchronize: configService.get<string>('NODE_ENV') !== 'production',
});
