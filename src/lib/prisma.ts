import { PrismaClient } from '@prisma/client';

declare global {
	// allow global `var` to keep value across module reloads in dev
	// eslint-disable-next-line no-var
	var prisma: PrismaClient | undefined;
}

export const prisma: PrismaClient = global.prisma || new PrismaClient();

if (process.env.NODE_ENV !== 'production') global.prisma = prisma;
