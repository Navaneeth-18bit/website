import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Check,
  Copy,
  ExternalLink,
  Landmark,
  QrCode,
  ShieldCheck,
  X,
} from 'lucide-react';
import { getImageUrl } from '@/lib/sanity';
import { useSiteData } from '@/lib/useSanityData';

type DonationModalProps = {
  open: boolean;
  onClose: () => void;
};

type PaymentTab = 'upi' | 'bank';

export function DonationModal({ open, onClose }: DonationModalProps) {
  const reduceMotion = useReducedMotion();
  const { siteSettings, donationSettings, loading, error } = useSiteData();
  const [activeTab, setActiveTab] = useState<PaymentTab>('upi');
  const [donationAmount, setDonationAmount] = useState('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const donationsEnabled = siteSettings?.donationsEnabled !== false;
  const numericAmount = Number(donationAmount);
  const isValidAmount = Number.isFinite(numericAmount) && numericAmount > 0;

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  const qrUrl = getImageUrl(donationSettings?.upiQrCode, { width: 700 });
  const upiId = donationSettings?.upiId?.trim();
  const bank = donationSettings?.bankAccount;

const upiDeepLink = upiId
  ? `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(
      bank?.accountHolderName || 'Thanal MEC',
    )}${isValidAmount ? `&am=${numericAmount}` : ''}&cu=INR&tn=${encodeURIComponent('THANAL DONATIONS')}`
  : null;

  const copyValue = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <AnimatePresence>
      {open && (
      <motion.div className="modal-backdrop" onClick={onClose}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.2 }}>
      {!reduceMotion && (
        <motion.div className="donation-ripple" aria-hidden="true"
          initial={{ scale: 0.1, opacity: 0.8 }}
          animate={{ scale: 1, opacity: 0 }}
          transition={{ duration: 0.85, ease: 'easeOut' }}
        />
      )}
      <motion.div
        className="donation-modal"
        initial={{ y: reduceMotion ? 0 : 20, scale: reduceMotion ? 1 : 0.97 }}
        animate={{ y: 0, scale: 1 }}
        exit={{ y: reduceMotion ? 0 : 8 }}
        transition={{ duration: reduceMotion ? 0 : 0.28, ease: 'easeOut' }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="donation-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close donation window"
        >
          <X size={20} />
        </button>

        <p className="eyebrow">
          <span /> Give with purpose
        </p>
        <h2 id="donation-modal-title">
          Your kindness,
          <br />
          <em>in motion.</em>
        </h2>

        {!donationsEnabled ? (
          <p className="modal-text">
            Online donations are currently paused by the Thanal team. Please reach out via our
            contact section if you would like to contribute directly.
          </p>
        ) : (
          <>
            <p className="modal-text">
              Every contribution supports Thanal’s student-led humanitarian work at MEC, Kochi.
            </p>

            <div className="payment-tabs" role="tablist" aria-label="Donation payment method">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'upi'}
                className={activeTab === 'upi' ? 'payment-tab active' : 'payment-tab'}
                onClick={() => setActiveTab('upi')}
              >
                <QrCode size={15} aria-hidden="true" />
                <span>UPI QR Code</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'bank'}
                className={activeTab === 'bank' ? 'payment-tab active' : 'payment-tab'}
                onClick={() => setActiveTab('bank')}
              >
                <Landmark size={15} aria-hidden="true" />
                <span>Bank Transfer</span>
              </button>
            </div>

            {loading ? (
              <div className="donation-empty">Loading payment details…</div>
            ) : error && !donationSettings ? (
              <div className="donation-empty">
                Payment details could not be loaded. Check your connection and try again.
              </div>
            ) : activeTab === 'upi' ? (
              <div className="upi-panel">
                {qrUrl ? (
                  <div className="qr-frame">
                    <img src={qrUrl} alt="Thanal MEC UPI QR Code" />
                  </div>
                ) : (
                  <div className="donation-empty">
                    UPI QR code has not been uploaded in Sanity Studio yet.
                  </div>
                )}

                {upiId ? (
                  <div className="copy-row">
                    <div>
                      <small>UPI ID</small>
                      <strong>{upiId}</strong>
                    </div>
                    <button
                      type="button"
                      className="copy-btn"
                      onClick={() => copyValue('upi', upiId)}
                      aria-label="Copy UPI ID"
                    >
                      {copiedKey === 'upi' ? <Check size={14} /> : <Copy size={14} />}
                      <span>{copiedKey === 'upi' ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                ) : null}

                {upiDeepLink ? (
                  <div className="upi-amount-box">
                    <label className="custom-amount">
                      Optional amount for UPI app (₹)
                      <input
                        type="text"
                        inputMode="numeric"
                        pattern="[0-9]*"
                        placeholder="Enter amount"
                        value={donationAmount}
                        onChange={(event) =>
                          setDonationAmount(event.target.value.replace(/[^\d]/g, ''))
                        }
                      />
                    </label>
                    <a href={upiDeepLink} className="button button-dark full-width">
                      Pay {isValidAmount ? `₹${numericAmount.toLocaleString('en-IN')} ` : ''}via UPI
                      App <ExternalLink size={16} />
                    </a>
                  </div>
                ) : null}
              </div>
            ) : bank ? (
              <div className="bank-panel">
                <div className="bank-row">
                  <div>
                    <small>Account Holder Name</small>
                    <strong>{bank.accountHolderName}</strong>
                  </div>
                  <button
                    type="button"
                    className="copy-btn"
                    onClick={() => copyValue('holder', bank.accountHolderName)}
                  >
                    {copiedKey === 'holder' ? <Check size={14} /> : <Copy size={14} />}
                    <span>{copiedKey === 'holder' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <div className="bank-row">
                  <div>
                    <small>Account Number</small>
                    <strong className="mono">{bank.accountNumber}</strong>
                  </div>
                  <button
                    type="button"
                    className="copy-btn"
                    onClick={() => copyValue('account', bank.accountNumber)}
                  >
                    {copiedKey === 'account' ? <Check size={14} /> : <Copy size={14} />}
                    <span>{copiedKey === 'account' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <div className="bank-row">
                  <div>
                    <small>IFSC Code</small>
                    <strong className="mono">{bank.ifscCode}</strong>
                  </div>
                  <button
                    type="button"
                    className="copy-btn"
                    onClick={() => copyValue('ifsc', bank.ifscCode)}
                  >
                    {copiedKey === 'ifsc' ? <Check size={14} /> : <Copy size={14} />}
                    <span>{copiedKey === 'ifsc' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <div className="bank-meta-grid">
                  <div>
                    <small>Bank</small>
                    <strong>{bank.bankName}</strong>
                  </div>
                  {bank.branchName ? (
                    <div>
                      <small>Branch</small>
                      <strong>{bank.branchName}</strong>
                    </div>
                  ) : null}
                  {bank.accountType ? (
                    <div>
                      <small>Account Type</small>
                      <strong className="capitalize">{bank.accountType}</strong>
                    </div>
                  ) : null}
                </div>
              </div>
            ) : (
              <div className="donation-empty">
                Bank account details have not been added in Sanity Studio yet.
              </div>
            )}

            <p className="secure-note">
              <ShieldCheck size={15} /> Direct transfer to Thanal MEC · Managed via Sanity
            </p>
          </>
        )}
      </motion.div>
      </motion.div>
      )}
    </AnimatePresence>
  );
}
