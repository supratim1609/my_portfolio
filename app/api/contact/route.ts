import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, subject, message, topic, timeline } = body;

    // Validate essential inputs
    if (!name || typeof name !== 'string' || !name.trim()) {
      return NextResponse.json(
        { error: 'Name is required.' },
        { status: 400 }
      );
    }

    if (!email || typeof email !== 'string' || !email.trim()) {
      return NextResponse.json(
        { error: 'Email is required.' },
        { status: 400 }
      );
    }

    if (!message || typeof message !== 'string' || !message.trim()) {
      return NextResponse.json(
        { error: 'Message content is required.' },
        { status: 400 }
      );
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      return NextResponse.json(
        { error: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }

    const transmission = {
      id: `TX-${Date.now().toString(36).toUpperCase()}`,
      timestamp: new Date().toISOString(),
      name: name.trim().slice(0, 100),
      email: email.trim().slice(0, 150),
      topic: topic ? String(topic).trim().slice(0, 100) : 'General Inquiry',
      timeline: timeline ? String(timeline).trim().slice(0, 100) : 'Flexible',
      subject: subject ? String(subject).trim().slice(0, 200) : 'Transmission via Connect Interface',
      message: message.trim().slice(0, 5000),
    };

    // Safely append to outreach.log
    try {
      const logPath = path.join(process.cwd(), 'outreach.log');
      const logEntry = `\n==================================================\n[${transmission.timestamp}] TRANSMISSION ID: ${transmission.id}\nTOPIC: ${transmission.topic} | TIMELINE: ${transmission.timeline}\nFROM: ${transmission.name} <${transmission.email}>\nSUBJECT: ${transmission.subject}\nMESSAGE:\n${transmission.message}\n==================================================\n`;
      await fs.appendFile(logPath, logEntry, 'utf8');
    } catch (logErr) {
      console.error('Failed to append transmission to log:', logErr);
    }

    return NextResponse.json({
      success: true,
      message: 'Transmission received. Protocol ACK recorded.',
      transmissionId: transmission.id,
    });
  } catch (err) {
    console.error('Error handling contact submission:', err);
    return NextResponse.json(
      { error: 'Transmission processing failed.' },
      { status: 500 }
    );
  }
}

