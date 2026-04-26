import type { CompanyType, EmailType, VerificationLevel } from "./catalogs";

export interface FormState {
    industries: string[];
    companySizes: string[];
    companyTipe?: CompanyType;
    includeKeywords?: string[];
    excludeKeywords?: string[];

    countries?: string[];
    states?: string[];
    cities?: string[];

    departments: string[];
    titlesInclude?: string[];
    titlesExclude?: string[];
    seniority: string[];

    fields: string[];
    emailType: EmailType;
    verificiationLevel: VerificationLevel;

    contactsRequested: number;
}

export interface OrderPayload {
    company?: {
        industries?: string[];
        sizes?: string[];
        type?: CompanyType;
        include_keywords?: string[];
        exclude_keywords?: string[];
    };
    geography?: {
        countries?: string[];
        states?: string[];
        cities?: string[];
    };
    people?: {
        departments?: string[];
        titles_include?: string[];
        titles_exclude?: string[];
        seniority?: string[];
    };
    data_verification?: {
        fields?: string[];
        email_type?: EmailType;
        verification_level?: VerificationLevel;
    };
    pricing: {
        contacts_requested: number;
        unit_price_base: number;
        unit_price_verification_addon: number;
        unit_price_total: number;
        total_usd: number;
    };
    created_at_iso: string;
    version: string;
}