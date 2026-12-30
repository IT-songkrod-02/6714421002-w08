import { NextResponse } from 'next/server';
import { queryProjectDB } from '@/app/lib/projectdb';

export async function POST(request: Request) {
  try {
    const { tls_name } = await request.json();
    const result: any = await queryProjectDB({
      query: 'INSERT INTO tools (tls_name) VALUES (?)',
      values: [tls_name],
    });
    return NextResponse.json(
      { message: 'เพิ่มข้อมูล Tools สำเร็จ', tls_id: result.insertId },
      { status: 201 }
    );
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}