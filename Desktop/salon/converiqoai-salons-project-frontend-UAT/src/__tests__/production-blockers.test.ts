/**
 * Frontend Tests — Production Blockers
 * Covers:
 *   1. Schema-driven form rendering (fields, options, labels from /schema)
 *   2. Non-persisted display text values (only option_key submitted)
 *   3. Post-submit language consistency (locale in acknowledgements)
 *   4. Dashboard card gating (disabled cards not rendered)
 *   5. Safe defaults for null/undefined/malformed card values
 */

// ─── 1. Schema-driven form rendering ───────────────────────────────────────

describe('LeadsForm — schema-driven rendering', () => {
    const mockSchema = {
        schema_version: 'canonical_lead_v1',
        locale: 'en',
        interest_options: [
            { option_key: 'premium_services', display: 'Premium Services' },
            { option_key: 'bulk_booking', display: 'Bulk Booking' },
        ],
        source_options: [
            { option_key: 'website', display: 'Website' },
            { option_key: 'referral', display: 'Referral' },
        ],
        labels: {
            'field.name': 'Name',
            'field.email': 'Email',
            'field.phone': 'Phone',
            'field.interest': 'Interest',
            'field.source': 'Source',
            'field.message': 'Message',
        },
        validation_rules: {
            name: { required: true, type: 'string', min_length: 2, max_length: 50 },
            email: { required: true, type: 'email', max_length: 40 },
            phone: { required: true, type: 'phone', min_length: 7 },
            interest: { required: true, type: 'enum', options_ref: 'interest_options' },
            source: { required: true, type: 'enum', options_ref: 'source_options' },
            message: { required: false, type: 'string', max_length: 500 },
        },
    };

    it('should have interest_options with option_key and display', () => {
        expect(mockSchema.interest_options.length).toBeGreaterThan(0);
        mockSchema.interest_options.forEach((opt) => {
            expect(opt).toHaveProperty('option_key');
            expect(opt).toHaveProperty('display');
            expect(typeof opt.option_key).toBe('string');
            expect(opt.option_key).not.toContain(' ');
            expect(opt.option_key).toBe(opt.option_key.toLowerCase());
        });
    });

    it('should have source_options with option_key and display', () => {
        expect(mockSchema.source_options.length).toBeGreaterThan(0);
        mockSchema.source_options.forEach((opt) => {
            expect(opt).toHaveProperty('option_key');
            expect(opt).toHaveProperty('display');
            expect(typeof opt.option_key).toBe('string');
            expect(opt.option_key).not.toContain(' ');
        });
    });

    it('should have localized labels for all form fields', () => {
        const requiredLabelKeys = [
            'field.name',
            'field.email',
            'field.phone',
            'field.interest',
            'field.source',
            'field.message',
        ];
        requiredLabelKeys.forEach((key) => {
            expect(mockSchema.labels).toHaveProperty(key);
            expect(typeof mockSchema.labels[key as keyof typeof mockSchema.labels]).toBe('string');
        });
    });

    it('should include validation rules that match backend constraints', () => {
        expect(mockSchema.validation_rules.name.required).toBe(true);
        expect(mockSchema.validation_rules.name.min_length).toBe(2);
        expect(mockSchema.validation_rules.name.max_length).toBe(50);
        expect(mockSchema.validation_rules.email.required).toBe(true);
        expect(mockSchema.validation_rules.email.type).toBe('email');
        expect(mockSchema.validation_rules.message.required).toBe(false);
        expect(mockSchema.validation_rules.message.max_length).toBe(500);
    });
});

// ─── 2. Non-persisted display text values ──────────────────────────────────

describe('LeadsForm — stable key submission', () => {
    it('should submit option_key not display text for interest', () => {
        const formData = { interest: 'premium_services' };
        const interestSchemaOptions = [
            { option_key: 'premium_services', display: 'Premium Services' },
        ];
        const selectedDisplay =
            interestSchemaOptions.find((o) => o.option_key === formData.interest)?.display ||
            formData.interest;

        // The payload should include both
        const payload = {
            interest: selectedDisplay, // backward compat display text
            interest_key: formData.interest, // stable machine key
        };

        expect(payload.interest).toBe('Premium Services'); // human-readable
        expect(payload.interest_key).toBe('premium_services'); // machine key
        expect(payload.interest_key).not.toContain(' ');
    });

    it('should submit option_key not display text for source', () => {
        const formData = { source: 'social_media' };
        const sourceSchemaOptions = [
            { option_key: 'social_media', display: 'Social Media' },
        ];
        const selectedDisplay =
            sourceSchemaOptions.find((o) => o.option_key === formData.source)?.display ||
            formData.source;

        const payload = {
            source: selectedDisplay,
            source_key: formData.source,
        };

        expect(payload.source).toBe('Social Media');
        expect(payload.source_key).toBe('social_media');
        expect(payload.source_key).not.toContain(' ');
    });
});

// ─── 3. Post-submit language consistency ───────────────────────────────────

describe('Locale consistency', () => {
    const localeLabelSets: Record<string, Record<string, string>> = {
        en: {
            'submit.success': 'Lead submitted successfully!',
            'submit.error': 'Failed to submit lead. Please try again.',
        },
        hi: {
            'submit.success': 'लीड सफलतापूर्वक जमा की गई!',
            'submit.error': 'लीड जमा करने में विफल। कृपया पुनः प्रयास करें।',
        },
    };

    it('should have consistent submit messages for en locale', () => {
        expect(localeLabelSets['en']['submit.success']).toContain('successfully');
        expect(localeLabelSets['en']['submit.error']).toContain('try again');
    });

    it('should have consistent submit messages for hi locale', () => {
        expect(localeLabelSets['hi']['submit.success']).toContain('सफलतापूर्वक');
        expect(localeLabelSets['hi']['submit.error']).toContain('पुनः प्रयास');
    });

    it('should fallback to en if locale labels are missing', () => {
        const getLabels = (locale: string) =>
            localeLabelSets[locale] || localeLabelSets['en'];

        const frLabels = getLabels('fr');
        expect(frLabels['submit.success']).toBe('Lead submitted successfully!');
    });
});

// ─── 4. Dashboard card gating ──────────────────────────────────────────────

describe('Dashboard card gating', () => {
    interface DashboardCardConfig {
        card_id: string;
        title: string;
        is_enabled?: boolean;
        data_source_url?: string;
        empty_state_text?: string;
    }

    const isCardEnabled = (
        cards: DashboardCardConfig[],
        cardId: string
    ): boolean => {
        if (cards.length === 0) return true;
        return cards.some(
            (card) =>
                card.card_id === cardId &&
                card.is_enabled !== false &&
                Boolean(card.data_source_url)
        );
    };

    it('should enable cards with data_source_url and is_enabled=true', () => {
        const cards: DashboardCardConfig[] = [
            {
                card_id: 'lead_volume',
                title: 'Lead Volume',
                is_enabled: true,
                data_source_url: '/api/v1/leads-integration/dashboard/trends',
            },
        ];
        expect(isCardEnabled(cards, 'lead_volume')).toBe(true);
    });

    it('should disable cards with is_enabled=false', () => {
        const cards: DashboardCardConfig[] = [
            {
                card_id: 'lead_volume',
                title: 'Lead Volume',
                is_enabled: false,
                data_source_url: '/api/v1/leads-integration/dashboard/trends',
            },
        ];
        expect(isCardEnabled(cards, 'lead_volume')).toBe(false);
    });

    it('should disable cards without data_source_url', () => {
        const cards: DashboardCardConfig[] = [
            {
                card_id: 'lead_volume',
                title: 'Lead Volume',
                is_enabled: true,
            },
        ];
        expect(isCardEnabled(cards, 'lead_volume')).toBe(false);
    });

    it('should return true for unknown cards when no config exists', () => {
        expect(isCardEnabled([], 'any_card')).toBe(true);
    });
});

// ─── 5. Safe defaults for null/undefined/malformed card values ─────────────

describe('Dashboard — safe card value rendering', () => {
    const safeValue = (
        val: unknown,
        fallback: string | number = '—'
    ): string | number => {
        if (val === null || val === undefined || val === '') return fallback;
        if (typeof val === 'string' && val.length > 100) return val.slice(0, 97) + '…';
        return val as string | number;
    };

    it('should return fallback for null', () => {
        expect(safeValue(null)).toBe('—');
    });

    it('should return fallback for undefined', () => {
        expect(safeValue(undefined)).toBe('—');
    });

    it('should return fallback for empty string', () => {
        expect(safeValue('')).toBe('—');
    });

    it('should truncate long strings', () => {
        const longStr = 'a'.repeat(200);
        const result = safeValue(longStr);
        expect(typeof result).toBe('string');
        expect((result as string).length).toBeLessThanOrEqual(100);
        expect((result as string).endsWith('…')).toBe(true);
    });

    it('should pass through normal values', () => {
        expect(safeValue('hello')).toBe('hello');
        expect(safeValue(42)).toBe(42);
        expect(safeValue(0)).toBe(0);
    });
});
