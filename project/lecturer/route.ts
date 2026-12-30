import { NextResponse } from 'next/server';
import { queryProjectDB } from '@/app/lib/projectdb';

export async function POST(request: Request) {
  try {
    const { lct_fname, lct_lname, lct_ttl_id } = await request.json();
    const result: any = await queryProjectDB({
      query: 'INSERT INTO lecturer (lct_fname, lct_lname, lct_ttl_id) VALUES (?, ?, ?)',
      values: [lct_fname, lct_lname, lct_ttl_id],
    });
    return NextResponse.json(
      { message: 'เพิ่มข้อมูล Lecturer สำเร็จ', lct_id: result.insertId },
      { status: 201 }
    );
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}