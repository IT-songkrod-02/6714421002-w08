import { NextResponse } from 'next/server';
import { queryProjectDB } from '@/app/lib/projectdb';

export async function POST(request: Request) {
  try {
    const { std_id, std_sid, std_fname, std_lname, std_ttl_id, std_prg_id } = await request.json();
    await queryProjectDB({
      query: `
        INSERT INTO student (std_id, std_sid, std_fname, std_lname, std_ttl_id, std_prg_id)
        VALUES (?, ?, ?, ?, ?, ?)
      `,
      values: [std_id, std_sid, std_fname, std_lname, std_ttl_id, std_prg_id],
    });
    return NextResponse.json(
      { message: 'เพิ่มข้อมูล Student สำเร็จ', std_id },
      { status: 201 }
    );
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}