import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function POST(req: NextRequest) {
  try {
    const { orderId } = await req.json()

    if (!orderId) {
      return NextResponse.json({ error: 'orderId шаардлагатай' }, { status: 400 })
    }

    const supabase = await createClient()
    const { data: order, error } = await supabase
      .from('orders')
      .select('*')
      .eq('id', orderId)
      .single()

    if (error || !order) {
      return NextResponse.json({ error: 'Захиалга олдсонгүй' }, { status: 404 })
    }

    const bylApiKey = process.env.BYL_API_KEY
    const bylMerchantId = process.env.BYL_MERCHANT_ID
    const appUrl = process.env.NEXT_PUBLIC_APP_URL

    if (!bylApiKey || !bylMerchantId) {
      return NextResponse.json({ error: 'Төлбөрийн тохиргоо дутуу байна' }, { status: 500 })
    }

    // byl.mn invoice үүсгэх
    const bylRes = await fetch('https://byl.mn/api/v1/invoice', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${bylApiKey}`,
      },
      body: JSON.stringify({
        merchant_id: bylMerchantId,
        amount: order.total,
        order_id: order.order_number,
        description: `EXILE захиалга #${order.order_number}`,
        success_url: `${appUrl}/payment/success`,
        fail_url: `${appUrl}/payment/failed`,
        callback_url: `${appUrl}/api/payment/webhook`,
      }),
    })

    const bylData = await bylRes.json()

    if (!bylRes.ok) {
      return NextResponse.json({ error: 'byl.mn алдаа гарлаа' }, { status: 500 })
    }

    // Invoice ID хадгалах
    await supabase
      .from('orders')
      .update({ payment_invoice_id: bylData.invoice_id })
      .eq('id', orderId)

    return NextResponse.json({ paymentUrl: bylData.payment_url })

  } catch {
    return NextResponse.json({ error: 'Серверийн алдаа' }, { status: 500 })
  }
}
