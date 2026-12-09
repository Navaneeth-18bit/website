import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowRight, Check, ShieldCheck, X } from 'lucide-react';
import { donationPresets } from '@/data/siteContent';

type DonationModalProps = {
  open: boolean;
  onClose: () => void;
};

export function DonationModal({ open, onClose }: DonationModalProps) {
  const [donationAmount, setDonationAmount] = useState('500');
  const [donationSent, setDonationSent] = useState(false);

  const numericAmount = Number(donationAmount);
  const isValidAmount = Number.isFinite(numericAmount) && numericAmount > 0;

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDonationSent(false);
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleClose = () => {
    setDonationSent(false);
    onClose();
  };

  const handleAmountChange = (rawValue: string) => {
    const digitsOnly = rawValue.replace(/[^\d]/g, '');
    setDonationAmount(digitsOnly);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isValidAmount) return;
    setDonationSent(true);
  };

  return (
    <div className="modal-backdrop" onClick={handleClose}>
      <div
        className="donation-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="donation-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          className="modal-close"
          onClick={handleClose}
          aria-label="Close donation window"
        >
          <X size={20} />
        </button>

        {donationSent ? (
          <div className="success-state modal-success">
            <span>
              <Check size={20} />
            </span>
            <h3 id="donation-modal-title">Thank you for choosing kindness.</h3>
            <p>
              Your intention to contribute ₹{numericAmount.toLocaleString('en-IN')} matters. The
              donation experience will be connected here soon.
            </p>
            <button type="button" className="button button-dark" onClick={handleClose}>
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <p className="eyebrow">
              <span /> Give with purpose
            </p>
            <h2 id="donation-modal-title">
              Your kindness,
              <br />
              <em>in motion.</em>
            </h2>
            <p className="modal-text">
              Choose an amount to start a ripple. Every contribution supports Thanal’s student-led
              humanitarian work.
            </p>
            <div className="amount-grid" role="group" aria-label="Preset donation amounts">
              {donationPresets.map((amount) => (
                <button
                  type="button"
                  className={donationAmount === amount ? 'amount active' : 'amount'}
                  key={amount}
                  onClick={() => setDonationAmount(amount)}
                >
                  ₹{amount}
                </button>
              ))}
            </div>
            <label className="custom-amount">
              Or enter another amount (₹)
              <input
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                placeholder="Enter amount"
                value={donationAmount}
                onChange={(event) => handleAmountChange(event.target.value)}
              />
            </label>
            <button
              type="submit"
              className="button button-dark full-width"
              disabled={!isValidAmount}
            >
              {isValidAmount
                ? `Continue with ₹${numericAmount.toLocaleString('en-IN')}`
                : 'Enter a valid amount'}{' '}
              <ArrowRight size={17} />
            </button>
            <p className="secure-note">
              <ShieldCheck size={15} /> Secure giving experience · Frontend preview
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
