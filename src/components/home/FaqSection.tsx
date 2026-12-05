import React, { useState } from 'react';
import { useLanguage } from '../../i18n/LanguageContext';
import { AEO_FAQS } from '../../utils/seoManager';

export const FaqSection: React.FC = () => {
  const { language, isRTL } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const faqs = AEO_FAQS[language];

  const l = (en: string, fr: string, ar: string) =>
    language === 'ar' ? ar : language === 'fr' ? fr : en;

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      style={{
        padding: '4.5rem 1.5rem',
        background: 'rgba(220, 224, 207, 0.35)',
        borderTop: '1px solid rgba(111, 127, 99, 0.25)'
      }}
    >
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <span className="section-eyebrow">
            {l('Direct Chemistry Answers & FAQ', 'Questions Fréquentes & Réponses', 'الأسئلة الشائعة والإجابات العلمية')}
          </span>
          <h2 id="faq-heading" className="section-title" style={{ marginBottom: '0.6rem' }}>
            {l(
              'Frequently Asked Questions about Chemify',
              'Questions Fréquentes sur Chemify',
              'أسئلة شائعة حول منصة كيميفاي'
            )}
          </h2>
          <p className="section-desc" style={{ maxWidth: '640px' }}>
            {l(
              'Clear, verified answers on our 118-element periodic table, live chemical reaction simulator, matrix equation balancer, and 10 free chemistry calculators.',
              'Réponses claires sur notre tableau périodique des 118 éléments, le simulateur de réactions en direct, l’équilibreur matriciel et nos 10 calculateurs gratuits.',
              'إجابات واضحة وموثقة حول الجدول الدوري لـ 118 عنصراً، ومحاكي التفاعلات الكيميائية الحي، وموازنة المعادلات، والحاسبات العشر المجانية.'
            )}
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <article
                key={idx}
                style={{
                  background: '#FAF8F5',
                  border: `1.5px solid ${isOpen ? '#4E5B47' : '#6F7F63'}`,
                  borderRadius: '14px',
                  overflow: 'hidden',
                  boxShadow: isOpen ? 'var(--shadow-md)' : 'var(--shadow-sm)',
                  transition: 'all 0.2s ease'
                }}
              >
                <h3 style={{ margin: 0 }}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    style={{
                      width: '100%',
                      padding: '1.1rem 1.25rem',
                      background: isOpen ? 'rgba(220, 224, 207, 0.5)' : 'transparent',
                      border: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '1rem',
                      cursor: 'pointer',
                      textAlign: isRTL ? 'right' : 'left',
                      color: '#4E5B47',
                      fontSize: '1.02rem',
                      fontWeight: 700,
                      fontFamily: 'var(--font-family)'
                    }}
                  >
                    <span>{item.question}</span>
                    <span
                      aria-hidden="true"
                      style={{
                        width: '26px',
                        height: '26px',
                        borderRadius: '50%',
                        background: isOpen ? '#4E5B47' : '#EDEAE1',
                        color: isOpen ? '#FAF8F5' : '#4E5B47',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '0.9rem',
                        flexShrink: 0,
                        transition: 'all 0.2s ease'
                      }}
                    >
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                </h3>
                {isOpen && (
                  <div
                    style={{
                      padding: '0.95rem 1.25rem 1.2rem',
                      color: '#5F6F5B',
                      fontSize: '0.95rem',
                      lineHeight: 1.7,
                      borderTop: '1px solid rgba(111, 127, 99, 0.2)'
                    }}
                  >
                    <p style={{ margin: 0 }}>{item.answer}</p>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
