type term = {
  from: string;
  to: string;
};

type Profile = {
  logo?: string;
  schoolName: string;
  email: string;
  country: string;
  state: string;
  sessionYear: string;
  sessionDuration: {
    from: string;
    to: string;
  };
  numberOfTerms: string;
  terms: { duration: term }[];
};

export type SchoolProfileData = Profile;
