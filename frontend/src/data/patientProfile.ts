interface PatientProfile {
  id: string;
  name: string;
  age: number;
  gender: string;
  bloodType: string;
  allergies: string[];
  emergencyContact: {
    name: string;
    relation: string;
    phone: string;
  };
  insurance: {
    provider: string;
    policyNumber: string;
  };
  primaryDoctor: {
    name: string;
    specialty: string;
    phone: string;
  };
}

export const patientProfile: PatientProfile = {
  id: "1",
  name: "Rahul Sharma",
  age: 45,
  gender: "Male",
  bloodType: "A+",
  allergies: ["Penicillin", "Shellfish", "Latex"],
  emergencyContact: {
    name: "Priya Sharma",
    relation: "Spouse",
    phone: "+91 98765 43210",
  },
  insurance: {
    provider: "Star Health Insurance",
    policyNumber: "SH123456789",
  },
  primaryDoctor: {
    name: "Dr. Sunita Sharma",
    specialty: "Internal Medicine",
    phone: "+91 91234 56789",
  },
};
