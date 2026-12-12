/**
 * Builds a properly encoded WhatsApp click-to-chat URL (`https://wa.me/...`)
 * with a pre-filled enquiry message.
 *
 * @param {string} phoneDigits - Digits-only phone number including country code (e.g. "910000000000").
 * @param {string} message - Plain-text enquiry message to pre-fill in WhatsApp.
 * @returns {string} Encoded WhatsApp URL.
 */
export function buildWhatsAppUrl(phoneDigits, message) {
  const sanitized = String(phoneDigits || '').replace(/[^\d]/g, '');
  const encodedText = encodeURIComponent(message);
  return `https://wa.me/${sanitized}?text=${encodedText}`;
}

/**
 * Builds a pre-filled WhatsApp enquiry message for a membership plan.
 *
 * @param {string} gymName - Name of the gym.
 * @param {{ name: string, duration: string, price: string }} plan - Membership plan object.
 * @returns {string} Pre-filled enquiry text.
 */
export function buildPlanEnquiryMessage(gymName, plan) {
  return (
    `Hello ${gymName} team! I would like to enquire about the ${plan.name} ` +
    `(${plan.duration} - ${plan.price}). Please share membership registration details and available timings.`
  );
}

/**
 * Builds a pre-filled WhatsApp enquiry message for a specific training program.
 *
 * @param {string} gymName - Name of the gym.
 * @param {string} programTitle - Title of the training program.
 * @returns {string} Pre-filled enquiry text.
 */
export function buildProgramEnquiryMessage(gymName, programTitle) {
  return (
    `Hello ${gymName} team! I am interested in your ${programTitle} program. ` +
    `Could you share consultation slots and coaching details?`
  );
}
