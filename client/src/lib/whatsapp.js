export const WHATSAPP_NUMBER = '51996557689'
export const WEBONES_WHATSAPP_NUMBER = '51924112145'

export function buildWhatsAppUrl(message = '', phone = WHATSAPP_NUMBER) {
  const encodedMessage = encodeURIComponent(message ?? '')
  return `https://api.whatsapp.com/send/?phone=${phone}&text=${encodedMessage}&type=phone_number&app_absent=0`
}

export function buildClassInquiryMessage(classItem) {
  const title = classItem?.title || 'this class'
  const duration = classItem?.duration || '...'
  const price = classItem?.price || '...'
  const features = Array.isArray(classItem?.features) && classItem.features.length > 0
    ? classItem.features.join(', ')
    : '...'

  return `Hi! I'd like more information about this class: ${title}. Duration: ${duration}. Price: ${price}. Includes: ${features}.`
}

export function buildRentalInquiryMessage(item) {
  const rates = item.rates.map(({ label, price }) => `${label} ${price}`).join(', ')
  return `Hi! I'd like more information about renting: ${item.title}. Rates: ${rates}.`
}

export function buildTripInquiryMessage(item) {
  return `Hi! I'd like more information about this trip: ${item.title}. Duration: ${item.duration}. Price: ${item.price}. Includes: ${item.features.join(', ')}.`
}

export function defaultInquiryMessage(context) {
  if (!context) return 'Hi! I need information.'

  if (typeof context === 'string') {
    return `Hi! I need information. Page: ${context}.`
  }

  const allowedFields = ['tripName', 'page', 'duration', 'guests', 'dates', 'level']
  const parts = allowedFields
    .filter((field) => Object.prototype.hasOwnProperty.call(context, field))
    .map((field) => {
      const value = context[field]
      if (value === undefined || value === null || value === '') return `${field}: ...`
      return `${field}: ${value}`
    })

  if (parts.length === 0) return 'Hi! I need information.'
  return `Hi! I need information. ${parts.join(' | ')}`
}
