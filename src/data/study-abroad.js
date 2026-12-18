import {
  GraduationCap,
  Building2,
  FileCheck,
  Plane,
} from "lucide-react";

export const studyAbroadInfo = {
  introduction: "",
  countries: [],
  services: [],
  benefits: [],
  process: [],
};

export const studyAbroadServices = [
  {
    id: "test-preparation",
    title: "Test Preparation",
    description: "SAT, IELTS and TOEFL",
    icon: GraduationCap,
  },
  {
    id: "university-admissions",
    title: "University Shortlisting & Admissions",
    description: "Explore suitable universities",
    icon: Building2,
  },
  {
    id: "application-support",
    title: "Application & Document Support",
    description: "Application guidance",
    icon: FileCheck,
  },
  {
    id: "visa-guidance",
    title: "Visa Guidance",
    description: "Visa & pre-departure support",
    icon: Plane,
  },
];

export const studyDestinations = [
  { id: "usa", name: "USA", flag: "🇺🇸" },
  { id: "uk", name: "UK", flag: "🇬🇧" },
  { id: "canada", name: "Canada", flag: "🇨🇦" },
  { id: "australia", name: "Australia", flag: "🇦🇺" },
  { id: "germany", name: "Germany", flag: "🇩🇪" },
];
