export const INDUSTRIES = [
    "Technology",
    "Healthcare",
    "Finance",
    "Manufacturing",
    "Retail",
    "Education",
    "Energy",
    "Transportation",
    "Hospitality",
    "Non-profit",
] as const;

export const COMPANY_SIZES = [
    "1-10",
    "11-50",
    "51-200",
    "201-500",
    "501-1000",
    "1001-5000",
    "5000+",
] as const;

export type CompanyType = "Both" | "B2B" | "B2C";

export const DEPARTMENTS = [
    "Executive",
    "Sales",
    "Marketing",
    "Operations",
    "Finance",
    "HR",
    "Customer Success",
    "Engineering",
    "Product",
    "Design",
] as const;

export const SENIORITY = [
    "Owner",
    "C-level",
    "VP",
    "Director",
    "Manager",
    "Lead",
    "Senior",
    "Junior",
] as const;

export const FIELD_OPTIONS = [
    "LinkedIn",
    "Website",
    "Source URL",
    "Twitter",
    "Company phone",
    "Company address",
    "Employee count",
    "Revenue",
] as const;


export type EmailType = "Work only" | "Allow generic if needed";
export type VerificationLevel = "Standard" | "Enhanced (+$0.15/contact)";