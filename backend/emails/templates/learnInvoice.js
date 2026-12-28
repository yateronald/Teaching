// The email sent when a payment is confirmed, with our PDF attached: our invoice when
// Paystack took the payment, our receipt when Polar did (Polar, the seller of record,
// also sends its own tax invoice).
const { baseHtml, detailCard, ctaButton, infoStrip, escapeHtml } = require('./base');

/**
 * Builds the payment confirmation email in English or French.
 *   kind           'invoice' (default) | 'receipt'
 *   priceLabel     the price before a voucher or a tax, when one of them changed it
 *   discountLabel  the voucher's line and discountValue, what it took off
 *   taxValue       the sales tax the payment company added (receipt)
 */
function paymentInvoice({
    lang,
    kind,
    company,
    name,
    invoiceNumber,
    offerName,
    amountLabel,
    priceLabel,
    discountLabel,
    discountValue,
    taxValue,
    chargedLabel,
    paidDate,
    validUntil,
    reference,
    coursesUrl,
    subscriptionUrl,
}) {
    const fr = lang === 'fr';
    const receipt = kind === 'receipt';
    const seller = company || 'Polar';
    const word = receipt ? (fr ? 'Reçu' : 'Receipt') : (fr ? 'Facture' : 'Invoice');
    const file = `${receipt ? 'Receipt' : 'Invoice'}-${invoiceNumber}.pdf`;
    const subject = fr
        ? `Paiement confirmé — ${word} ${invoiceNumber}`
        : `Payment confirmed — ${word} ${invoiceNumber}`;
    const preheader = receipt
        ? (fr
            ? `Votre formule ${offerName} est active. Votre reçu PDF est joint.`
            : `Your plan ${offerName} is now active. Your PDF receipt is attached.`)
        : (fr
            ? `Votre formule ${offerName} est active. Votre facture PDF en USD est jointe.`
            : `Your plan ${offerName} is now active. Your official USD PDF invoice is attached.`);
    const title = fr ? 'Paiement confirmé' : 'Payment confirmed';
    const eyebrow = receipt
        ? (fr ? 'REÇU ET ACCÈS' : 'RECEIPT & ACCESS')
        : (fr ? 'FACTURE ET ACCÈS' : 'INVOICE & ACCESS');
    const mono = (v, size = '') => `<span style="font-family: 'SFMono-Regular', Menlo, Consolas, monospace;${size}">${escapeHtml(v)}</span>`;

    const rows = [
        { label: receipt ? (fr ? 'Numéro du reçu' : 'Receipt number') : (fr ? 'Numéro de facture' : 'Invoice number'), value: mono(invoiceNumber) },
        { label: fr ? 'Formule' : 'Plan', value: escapeHtml(offerName) },
        ...(priceLabel ? [{ label: fr ? 'Prix' : 'Price', value: escapeHtml(priceLabel) }] : []),
        ...(discountLabel && discountValue ? [{ label: escapeHtml(discountLabel), value: escapeHtml(discountValue) }] : []),
        ...(taxValue ? [{ label: fr ? 'Taxe de vente' : 'Sales tax', value: escapeHtml(taxValue) }] : []),
        { label: receipt ? (fr ? 'Total payé (USD)' : 'Total paid (USD)') : (fr ? 'Montant facturé (USD)' : 'Amount billed (USD)'), value: escapeHtml(amountLabel) },
        ...(chargedLabel ? [{ label: fr ? 'Règlement Paystack' : 'Paystack settlement', value: escapeHtml(chargedLabel) }] : []),
        { label: fr ? 'Date de paiement' : 'Payment date', value: escapeHtml(paidDate) },
        ...(validUntil ? [{ label: fr ? 'Accès actif jusqu’au' : 'Access valid until', value: escapeHtml(validUntil) }] : []),
        { label: fr ? 'Référence de transaction' : 'Transaction reference', value: mono(reference, ' font-size:12.5px;') },
    ];

    const attached = receipt
        ? (fr
            ? `Votre reçu en PDF (<strong>${escapeHtml(file)}</strong>) est joint à cet e-mail et reste téléchargeable à tout moment depuis votre page Abonnement. ${escapeHtml(seller)}, notre partenaire de paiement et vendeur officiel, vous envoie aussi sa propre facture avec le détail des taxes.`
            : `Your PDF receipt (<strong>${escapeHtml(file)}</strong>) is attached to this email and stays available anytime on your Subscription page. ${escapeHtml(seller)}, our payment partner and the seller of record, also sends you its own invoice with the tax details.`)
        : (fr
            ? `Votre facture officielle en PDF (<strong>${escapeHtml(file)}</strong>) est jointe à cet e-mail et reste téléchargeable à tout moment depuis votre page Abonnement.`
            : `Your official PDF invoice (<strong>${escapeHtml(file)}</strong>) is attached to this email and remains available anytime on your Subscription page.`);

    const bodyHtml = `
      <p style="margin:0 0 14px; font-size:15px; color:#0f172a;">
        ${fr ? 'Bonjour' : 'Hi'} <strong>${escapeHtml(name || (fr ? '' : 'there'))}</strong>,
      </p>
      <p style="margin:0 0 20px; font-size:14.5px; color:#475569; line-height:1.65;">
        ${fr
            ? `Merci pour votre paiement ! Votre formule <strong>${escapeHtml(offerName)}</strong> sur Learn French with Natives est active dès maintenant.`
            : `Thank you for your payment! Your <strong>${escapeHtml(offerName)}</strong> plan on Learn French with Natives is active from now on.`}
      </p>
      ${detailCard({ title: receipt ? (fr ? 'Récapitulatif du reçu' : 'Receipt summary') : (fr ? 'Récapitulatif de la facture' : 'Invoice summary'), rows })}
      ${infoStrip({ tone: 'success', text: attached })}
      ${ctaButton({ label: fr ? 'Accéder à mes cours' : 'Start learning now', href: coursesUrl })}
      <p style="margin:0; font-size:13px; color:#64748b; text-align:center;">
        <a href="${escapeHtml(subscriptionUrl)}" style="color:#4338ca; text-decoration:underline;">
          ${receipt
              ? (fr ? 'Voir mon abonnement et télécharger mes reçus' : 'View subscription & download receipts')
              : (fr ? 'Voir mon abonnement et télécharger mes factures' : 'View subscription & download invoices')}
        </a>
      </p>`;

    const lines = [
        `${word}${fr ? ' :' : ':'} ${invoiceNumber}`,
        ...(priceLabel ? [`${fr ? 'Prix :' : 'Price:'} ${priceLabel}`] : []),
        ...(discountLabel && discountValue ? [`${discountLabel}${fr ? ' :' : ':'} ${discountValue}`] : []),
        ...(taxValue ? [`${fr ? 'Taxe de vente :' : 'Sales tax:'} ${taxValue}`] : []),
        `${receipt ? (fr ? 'Total payé :' : 'Total paid:') : (fr ? 'Montant :' : 'Amount:')} ${amountLabel}`,
        ...(chargedLabel ? [`${fr ? 'Règlement Paystack :' : 'Paystack settlement:'} ${chargedLabel}`] : []),
        `${fr ? 'Date :' : 'Date:'} ${paidDate}`,
        ...(validUntil ? [`${fr ? 'Valable jusqu’au :' : 'Valid until:'} ${validUntil}`] : []),
        `${fr ? 'Référence :' : 'Reference:'} ${reference}`,
    ].join('\n');
    const text = fr
        ? `Bonjour ${name || ''},\n\nMerci pour votre paiement ! Votre formule ${offerName} est maintenant active.\n\n${lines}\n\n${receipt ? `Votre reçu PDF est joint à cet e-mail. ${seller}, notre partenaire de paiement et vendeur officiel, vous envoie aussi sa propre facture.` : 'Votre facture PDF officielle est jointe à cet e-mail.'}\n\nAccéder à mes cours : ${coursesUrl}\nAbonnement : ${subscriptionUrl}`
        : `Hi ${name || 'there'},\n\nThank you for your payment! Your ${offerName} plan is now active.\n\n${lines}\n\n${receipt ? `Your PDF receipt is attached to this email. ${seller}, our payment partner and the seller of record, also sends you its own invoice.` : 'Your official PDF invoice is attached to this email.'}\n\nStart learning: ${coursesUrl}\nSubscription: ${subscriptionUrl}`;

    return {
        subject,
        html: baseHtml({ subject, preheader, eyebrow, title, bodyHtml, lang }),
        text,
    };
}

module.exports = require('../language').inMailLanguage({ paymentInvoice });
