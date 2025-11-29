import { NextRequest, NextResponse } from 'next/server';
import { readFile, writeFile } from 'fs/promises';
import path from 'path';

const DATA_PATH = path.join(process.cwd(), 'data', 'car_data.json');

async function readDataFile() {
  const raw = await readFile(DATA_PATH, 'utf8');
  return JSON.parse(raw);
}

export async function GET() {
  try {
    const data = await readDataFile();
    return NextResponse.json({ success: true, data });
  } catch (error: any) {
    console.error('GET /api/mock-data error:', error);
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const payload = await request.json();

    if (!payload || !Array.isArray(payload.inventory) || !Array.isArray(payload.testimonials)) {
      return NextResponse.json(
        { success: false, message: 'Payload harus berisi inventory[] dan testimonials[]' },
        { status: 400 }
      );
    }

    await writeFile(DATA_PATH, JSON.stringify(payload, null, 2), 'utf8');
    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('POST /api/mock-data error:', error);
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}
