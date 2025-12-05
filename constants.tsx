import React from 'react';
import { MapPin, Phone, Mail, Calendar, User, Clock, CheckCircle2 } from 'lucide-react';
import { ContactDetail, Education, Job, Skill, Interest } from './types';

export const CONTACT_INFO: ContactDetail[] = [
  { icon: MapPin, text: 'Barnsley, UK', label: 'Location' },
  { icon: Phone, text: '07398 394898', href: 'tel:07398394898', label: 'Phone' },
  { icon: Mail, text: 'freddiewajner1@icloud.com', href: 'mailto:freddiewajner1@icloud.com', label: 'Email' },
  { icon: Calendar, text: 'Age 16 (DOB: 11/10/2008)', label: 'Age' },
  { icon: User, text: 'Non-smoker', label: 'Status' },
];

export const PROFILE_TEXT = "Mature and hardworking school leaver seeking part-time employment (including weekends) or an apprenticeship in a hands-on trade (Joinery, Plumbing, Engineering, Electrician) or Retail. Reliable, punctual, and committed with a strong work ethic and excellent attendance record.";

export const EDUCATION_HISTORY: Education[] = [
  {
    institution: 'Barnsley College',
    period: 'September 2025–Present',
    details: <p className="text-gray-600">Carpentry & Joinery Level 2</p>
  },
  {
    institution: 'Darton Academy',
    period: '2022–2025',
    details: (
      <div className="text-gray-600">
        <strong className="block text-slate-700 mb-1">GCSE Results (August 2025):</strong>
        <ul className="list-disc pl-5 space-y-1">
          <li>Mathematics: Grade 5</li>
          <li>English: Grade 5</li>
          <li>Science: Grade 4/5</li>
          <li>Sports Studies: Pass</li>
        </ul>
      </div>
    )
  }
];

export const EMPLOYMENT_HISTORY: Job[] = [
  {
    company: 'Direct Global Trading',
    period: 'August 2025–Present',
    role: 'Warehouse Operative (Temporary/Seasonal)',
    details: (
      <ul className="list-disc pl-5 text-gray-600 space-y-1">
        <li>Assisted with building clearance operations</li>
        <li>Currently working in warehouse environment packing and loading goods</li>
        <li>Demonstrates reliability and adaptability in a fast-paced work setting</li>
      </ul>
    )
  }
];

export const SKILLS: Skill[] = [
  { name: 'Teamwork', description: 'Works effectively with others' },
  { name: 'Excellent Attendance', description: 'Consistently punctual' },
  { name: 'Communication', description: 'Clear and professional' },
  { name: 'Hardworking', description: 'Strong work ethic' },
  { name: 'Quick Learner', description: 'Adapts rapidly to new tasks' },
];

export const INTERESTS: Interest[] = [
  {
    title: 'Football',
    description: 'Experienced footballer with several years of competitive play at club level (Darton Crowns/Pogmoor FC and Wath Stars). I have now finished playing competitive football to increase my availability for weekend work. Previously awarded Player\'s Player and Manager\'s Player trophies, demonstrating commitment and team spirit.'
  },
  {
    title: 'Fitness & Socialising',
    description: 'Regular gym training and maintaining an active, healthy lifestyle.'
  }
];

export const AVAILABILITY_TEXT = "Available for part-time work around college schedule (including weekends) and full-time during holidays.";

export const HOLIDAYS = [
  '25 October – 1 November 2025',
  '16 – 23 February 2026'
];