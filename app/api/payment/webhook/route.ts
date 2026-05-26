import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import crypto from 'crypto'

export async function POST(req: NextRequest) {
  try {
    const body = await req.text()
    const signature = req.headers.get('x-byl-signature') ?? ''
    const secret = process.env.BYL_WEBHOOK_SECRET ?? ''

    // Гарын үсэг шалгах
    const expected = crypto
      .createHmac('sha256', secret)
      .update(body)
      .digest('hex')

    if (signature !== expected) {
      return NextResponse.json({ error: 'Гарын үсэг буруу' }, { status: 401 })
    }

    const payload = JSON.parse(body)
    const { invoice_id, status, order_id } = payload

    if (status !== 'paid') {
      return NextResponse.json({ ok: true })
    }

    const supabase = await createClient()

    await supabase
      .from('orders')
      .update({ payment_status: 'paid', status: 'processing' })
      .eq('payment_invoice_id', invoice_id)
      .eq('order_number', order_id)

    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: 'Серверийн алдаа' }, { status: 500 })
  }
}
