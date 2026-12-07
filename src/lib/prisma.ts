import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { PrismaClient } from "@/generated/prisma/client";
import { terapkanFilterSoftDelete } from "@/lib/soft-delete-filter";

const connectionString = `${process.env.DATABASE_URL}`;

function createPrismaClients() {
    // max kecil: koneksi hanya hidup selama satu request di Cloudflare Workers
    const adapter = new PrismaPg({ connectionString, max: 5 });
    const dasar = new PrismaClient({ adapter });

    const terfilter = dasar.$extends({
        name: "soft-delete",
        query: {
            $allModels: {
                $allOperations({ model, operation, args, query }) {
                    return query(terapkanFilterSoftDelete(model, operation, args) as typeof args);
                },
            },
        },
    });

    return { dasar, terfilter };
}

type Clients = ReturnType<typeof createPrismaClients>;

// Di Cloudflare Workers, koneksi database TIDAK boleh dipakai ulang antar request
// (penyebab error "Worker's code had hung"). Jadi klien dibuat sekali per request,
// dikunci pada objek `ctx` milik request tersebut.
const perRequest = new WeakMap<object, Clients>();
let lokal: Clients | undefined; // dipakai saat `next dev` dan saat `next build`

function getClients(): Clients {
    try {
        const { ctx } = getCloudflareContext();
        let c = perRequest.get(ctx);
        if (!c) {
            c = createPrismaClients();
            perRequest.set(ctx, c);
        }
        return c;
    } catch {
        // Bukan di dalam request Workers (dev lokal / build)
        return (lokal ??= createPrismaClients());
    }
}

function lazyProxy<T extends object>(pilih: (c: Clients) => T): T {
    return new Proxy({} as T, {
        get(_target, prop) {
            const klien = pilih(getClients()) as Record<string | symbol, unknown>;
            const nilai = klien[prop];
            return typeof nilai === "function"
                ? (nilai as (...args: unknown[]) => unknown).bind(klien)
                : nilai;
        },
    });
}

const prisma = lazyProxy((c) => c.terfilter);
const prismaAll = lazyProxy((c) => c.dasar);

type PrismaTx = Omit<typeof prisma, "$connect" | "$disconnect" | "$on" | "$transaction" | "$extends" | "$use">;

export { prisma, prismaAll };
export type { PrismaTx };