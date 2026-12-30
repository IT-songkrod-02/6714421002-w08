import { NextResponse } from 'next/server';
import { queryProjectDB } from '@/app/lib/projectdb';

// GET: แสดงข้อมูลตาราง Project ทั้งหมด
export async function GET() {
  try {
    const sql = `
      SELECT 
        p.prj_id,
        p.prj_name_th,
        p.prj_name_en,
        ps.pst_name AS status_name,
        pt.ptt_name AS type_name,
        CONCAT(l.lct_fname, ' ', l.lct_lname) AS advisor_name
      FROM project p
      LEFT JOIN project_status ps ON p.prj_stt_id = ps.pst_id
      LEFT JOIN project_type pt ON p.prj_ppt_id = pt.ptt_id
      LEFT JOIN lecturer l ON p.prj_lct_id = l.lct_id
      ORDER BY p.prj_id DESC
    `;
    const data = await queryProjectDB({ query: sql });
    return NextResponse.json(data);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// POST: เพิ่มข้อมูลตาราง Project
export async function POST(request: Request) {
  try {
    const { prj_name_th, prj_name_en, prj_stt_id, prj_ppt_id, prj_lct_id } = await request.json();
    const result: any = await queryProjectDB({
      query: `
        INSERT INTO project (prj_name_th, prj_name_en, prj_stt_id, prj_ppt_id, prj_lct_id)
        VALUES (?, ?, ?, ?, ?)
      `,
      values: [prj_name_th, prj_name_en, prj_stt_id, prj_ppt_id, prj_lct_id],
    });
    return NextResponse.json(
      { message: 'เพิ่มข้อมูล Project สำเร็จ', prj_id: result.insertId },
      { status: 201 }
    );
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}