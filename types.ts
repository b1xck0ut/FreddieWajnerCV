// Fix: Import React to allow usage of React.ReactNode
import React from 'react';
import { LucideIcon } from 'lucide-react';

export interface ContactDetail {
  icon: LucideIcon;
  text: string;
  href?: string;
  label: string;
}

export interface Education {
  institution: string;
  period: string;
  details: React.ReactNode;
}

export interface Job {
  company: string;
  period: string;
  role: string;
  details: React.ReactNode;
}

export interface Skill {
  name: string;
  description: string;
}

export interface Interest {
  title: string;
  description: string;
}