import dotenv from "dotenv";
import path from "node:path";
import { fileURLToPath } from "node:url";

const envPath = path.join(path.dirname(fileURLToPath(import.meta.url)), ".env");
const envResult = dotenv.config({ path: envPath });

if (envResult.error && envResult.error.code !== "ENOENT") {
    throw envResult.error;
}

export function requireLoginCredentials(_request, _context, _events, done) {
    const missing = ["TEST_EMAIL", "TEST_PASSWORD"].filter((name) => {
        const value = process.env[name];
        return typeof value !== "string" || value.trim() === "";
    });

    if (missing.length > 0) {
        return done(
            new Error(
                `Missing ${missing.join(" and ")}. Set them in backend/.env or the environment before running npx artillery run load-test.yml.`
            )
        );
    }

    done();
}

export async function assertStatus200(request, response) {
    if (response.statusCode !== 200) {
        throw new Error(
            `${request.method} ${request.url} expected HTTP 200; received ${response.statusCode}`
        );
    }
}
