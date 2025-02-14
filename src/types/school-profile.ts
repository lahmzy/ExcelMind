type term = {
    startDate: Date;
    endDate: Date;
};

type Profile = {
    logo?: string;
    schoolName: string;
    email: string;
    country: string;
    state: string;
    sessionYear: string;
    sessionStartDate: Date;
    sessionEndDate: Date;
    numberOfTerms: string;
    terms: term[]
};

export type SchoolProfileData = Profile

