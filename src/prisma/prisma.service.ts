import { Injectable } from '@nestjs/common';
import { PrismaClient } from '../generated/prisma/client.js';
import { PrismaPg } from '@prisma/adapter-pg';
import { ConfigService } from '@nestjs/config';
import { EnvVars } from '../config/env.validation.js';
import { config } from 'process';

@Injectable()
export class PrismaService extends PrismaClient {
  constructor(configService: ConfigService<EnvVars, true>) {
    const databaseUrl = configService.getOrThrow('DATABASE_URL', {
      infer: true,
    });
    const adapter = new PrismaPg({
      connectionString: databaseUrl,
    });
    super({ adapter });
  }
}
