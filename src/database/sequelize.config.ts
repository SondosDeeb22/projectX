// ==========================================================================================
//? Import 
// ==========================================================================================

import { ConfigService } from '@nestjs/config';
import { SequelizeModuleOptions } from '@nestjs/sequelize';

// modules
import { User } from '../modules/users/user.model';
import { Product } from '../modules/products/product.model';
import { Inventory } from '../modules/inventory/inventory.model';


// ==========================================================================================
export const getSequelizeConfig = (configService: ConfigService): SequelizeModuleOptions => {
  // base url provide access to serverless database(neon)
  const databaseUrl = configService.get<string>('DATABASE_URL');

  if (databaseUrl) {
    return {
      dialect: 'postgres',
      uri: databaseUrl,
      dialectOptions: {
        ssl: {
          require: true,
          rejectUnauthorized: false, // Required for secure serverless connection to Neon
        },
      },
      models: [User, Product, Inventory],
      autoLoadModels: true,
      synchronize: configService.get<string>('NODE_ENV') !== 'production',
    };
  }

  // ---------------------------------


  return {
    dialect: 'postgres',
    host: configService.get<string>('DB_HOST', 'localhost'),
    port: configService.get<number>('DB_PORT', 5432),
    username: configService.get<string>('DB_USERNAME', 'postgres'),
    password: configService.get<string>('DB_PASSWORD', ''),
    database: configService.get<string>('DB_DATABASE', 'postgres'),
    dialectOptions: configService.get<string>('NODE_ENV') === 'development' ? {
      ssl: {
        require: true,
        rejectUnauthorized: false,
      }
    } : {},
    models: [User, Product, Inventory],
    autoLoadModels: true,
    synchronize: configService.get<string>('NODE_ENV') !== 'development',
  };
};
