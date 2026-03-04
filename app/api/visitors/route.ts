import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const DATA_FILE = path.join(process.cwd(), "data", "visitors.json");

function readCount(): number {
    try {
        if (!fs.existsSync(DATA_FILE)) {
            return 0;
        }
        const raw = fs.readFileSync(DATA_FILE, "utf-8");
        const json = JSON.parse(raw);
        return typeof json.count === "number" ? json.count : 0;
    } catch {
        return 0;
    }
}

function writeCount(count: number): void {
    const dir = path.dirname(DATA_FILE);
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify({ count }, null, 2), "utf-8");
}

// GET /api/visitors → incrementa e retorna o novo valor
export async function GET() {
    const current = readCount();
    const next = current + 1;
    writeCount(next);

    return NextResponse.json({ count: next });
}
