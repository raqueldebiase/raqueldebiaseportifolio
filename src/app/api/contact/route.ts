import { NextResponse } from 'next/server';
import { Pool } from 'pg';

// The pool connects only when a message is sent, so the site builds and runs without a database.
const pool = new Pool({ connectionString: process.env.POSTGRES_URL });

export async function POST(request: Request) {
  try {
    const { name, email, message } = await request.json();

    if (!name || !email || !message) {
      return NextResponse.json({ success: false, message: 'All fields are required' }, { status: 400 });
    }

    await pool.query(
      'INSERT INTO form_submissions (name, email, message) VALUES ($1, $2, $3)',
      [name, email, message]
    );

    return NextResponse.json({ success: true, message: 'Message sent successfully' });
  } catch (error) {
    console.error('Error processing form submission:', error);
    return NextResponse.json({ success: false, message: 'An error occurred' }, { status: 500 });
  }
}
