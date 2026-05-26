// byl.mn төлбөрийн систем
// Docs: https://byl.mn/developers

const BYL_BASE_URL = 'https://byl.mn/api/v1'
const BYL_API_KEY = process.env.BYL_MN_API_KEY!
const BYL_MERCHANT_ID = process.env.BYL_MN_MERCHANT_ID!

// Нэхэмжлэл үүсгэх
export async function createInvoice(params: {
  amount: number
  orderId: string
  description: string
  callbackUrl: string
  returnUrl: string
}) {
  const res = await fetch(`${BYL_BASE_URL}/invoice/create`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${BYL_API_KEY}`,
    },
    body: JSON.stringify({
      merchant_id: BYL_MERCHANT_ID,
      amount: params.amount,
      order_id: params.orderId,
      description: params.description,
      callback_url: params.callbackUrl,
      return_url: params.returnUrl,
    }),
  })

  if (!res.ok) {
    throw new Error('byl.mn invoice үүсгэхэд алдаа гарлаа')
  }

  return res.json()
}

// Webhook signature шалгах
export function verifyWebhookSignature(
  payload: string,
  signature: string
): boolean {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const crypto = require('crypto')
  const expected = crypto
    .createHmac('sha256', BYL_API_KEY)
    .update(payload)
    .digest('hex')
  return expected === signature
}

// Нэхэмжлэлийн статус шалгах
export async function checkInvoiceStatus(invoiceId: string) {
  const res = await fetch(`${BYL_BASE_URL}/invoice/${invoiceId}`, {
    headers: {
      'Authorization': `Bearer ${BYL_API_KEY}`,
    },
  })
  return res.json()
}
