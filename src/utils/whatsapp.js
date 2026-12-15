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
 * Builds a pre-filled WhatsApp enquiry message for a membership plan (Iron Edge Fitness demo).
 */
export function buildPlanEnquiryMessage(gymName, plan) {
  return (
    `Hello ${gymName} team! I would like to enquire about the ${plan.name} ` +
    `(${plan.duration} - ${plan.price}). Please share membership registration details and available timings.`
  );
}

/**
 * Builds a pre-filled WhatsApp enquiry message for a specific training program (Iron Edge Fitness demo).
 */
export function buildProgramEnquiryMessage(gymName, programTitle) {
  return (
    `Hello ${gymName} team! I am interested in your ${programTitle} program. ` +
    `Could you share consultation slots and coaching details?`
  );
}

/**
 * Builds a pre-filled WhatsApp enquiry message from the WebForge Studio contact form.
 */
export function buildAgencyEnquiryMessage(brandName, { name, phone, businessName, businessType, packageInterest, requirements }) {
  const lines = [
    `Hello ${brandName}! I would like a free website consultation.`,
    `Name: ${name}`,
    `Phone: ${phone}`,
  ];
  if (businessName) lines.push(`Business Name: ${businessName}`);
  if (businessType) lines.push(`Business Type: ${businessType}`);
  if (packageInterest) lines.push(`Package Interest: ${packageInterest}`);
  if (requirements) lines.push(`Project Requirements: ${requirements}`);
  return lines.join('\n');
}

/**
 * Builds a pre-filled WhatsApp enquiry message for any demo concept business.
 */
export function buildDemoEnquiryMessage(businessName, topic) {
  return `Hello ${businessName} team! I would like to enquire about ${topic}. Please share more details.`;
}
