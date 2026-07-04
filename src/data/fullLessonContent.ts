// Complete lesson content structure for each module
import {
  Shield,
  Network,
  Globe,
  Key,
  Fish,
  Bug,
  Scale,
  Terminal,
} from 'lucide-react';

export interface WhyItMatter {
  icon: 'shield' | 'alert' | 'users' | 'target';
  title: string;
  description: string;
}

export interface CoreConcept {
  title: string;
  description: string;
}

export interface DiagramElement {
  label: string;
  description?: string;
  color?: string;
}

export interface Mistake {
  mistake: string;
  why: string;
  consequence: string;
}

export interface Practice {
  title: string;
  description: string;
  tip?: string;
}

export interface MythFact {
  myth: string;
  fact: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface Resource {
  title: string;
  url?: string;
  type: 'documentation' | 'video' | 'article' | 'platform';
  description?: string;
}

export interface FullLessonContent {
  id: string;
  title: string;
  description: string;
  readingTime: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  overview: string;
  whyItMatters: WhyItMatter[];
  coreConcepts: CoreConcept[];
  diagramType: 'flow' | 'shield' | 'network' | 'attack' | 'layers';
  diagramElements: DiagramElement[];
  scenario: string;
  scenarioQuestion: string;
  warningSigns: string[];
  correctActions: string[];
  mistakes: Mistake[];
  practices: Practice[];
  mythFactCards: MythFact[];
  quizQuestions: QuizQuestion[];
  keyTakeaways: string[];
  resources: Resource[];
}

// Cybersecurity Basics Lesson
export const cybersecurityBasicsLesson: FullLessonContent = {
  id: 'cybersecurity-basics',
  title: 'Cybersecurity Basics',
  description: 'Learn the fundamental concepts of protecting your digital life.',
  readingTime: '8 min read',
  difficulty: 'Beginner',
  overview: `Cybersecurity is the practice of protecting systems, networks, and data from digital attacks. Every time you connect to the internet, use email, or store files online, you benefit from cybersecurity measures working behind the scenes.

In our increasingly digital world, understanding cybersecurity basics is essential for everyone—not just IT professionals. From protecting your personal photos to safeguarding your financial information, basic security knowledge helps you make smarter decisions online.

This lesson introduces you to the core principles of cybersecurity and explains why protecting yourself online matters more than ever.`,
  whyItMatters: [
    { icon: 'shield', title: 'Personal Data Protection', description: 'Your personal information—photos, messages, financial records—is valuable and needs protection from theft and misuse.' },
    { icon: 'alert', title: 'Growing Threats', description: 'Cyber attacks increased by 38% globally. Ransomware attacks occur every 11 seconds on average.' },
    { icon: 'users', title: 'Protecting Others', description: 'Good security practices protect not just you, but your family, friends, and colleagues you interact with online.' },
    { icon: 'target', title: 'Career Opportunities', description: 'Cybersecurity is one of the fastest-growing fields with over 3.5 million unfilled positions globally.' },
  ],
  coreConcepts: [
    { title: 'CIA Triad', description: 'Three core principles: Confidentiality (privacy), Integrity (accuracy), and Availability (accessibility) of data.' },
    { title: 'Threats', description: 'Any potential danger that could exploit a vulnerability—malware, phishing, hackers, natural disasters.' },
    { title: 'Vulnerabilities', description: 'Weaknesses in systems that could be exploited—unpatched software, weak passwords, misconfigurations.' },
    { title: 'Risk', description: 'The potential for loss when a threat exploits a vulnerability. Understanding risk helps prioritize protections.' },
    { title: 'Security Controls', description: 'Measures taken to reduce risk—firewalls, antivirus, encryption, user training.' },
    { title: 'Defense in Depth', description: 'Layered security approach where multiple controls protect assets if one layer fails.' },
  ],
  diagramType: 'shield',
  diagramElements: [
    { label: 'Confidentiality' },
    { label: 'Integrity' },
    { label: 'Availability' },
    { label: 'Authentication' },
    { label: 'Authorization' },
  ],
  scenario: `You receive an email that appears to be from your bank's security department:

"Dear Valued Customer, We have detected unusual activity on your account. To prevent unauthorized transactions, please verify your identity immediately by clicking the secure link below. Failure to verify within 24 hours will result in account suspension.

Click here to verify now: www.bank-secure-verification.xyz

Thank you for your prompt attention.
Security Team"`,
  scenarioQuestion: 'What warning signs should you notice in this email?',
  warningSigns: [
    'Generic greeting ("Dear Valued Customer") instead of your name',
    'Creates false urgency with 24-hour deadline',
    'Suspicious URL (.xyz instead of official bank domain)',
    'Threatens negative consequences to pressure action',
    'Asks you to click a link instead of directing you to the official site',
  ],
  correctActions: [
    'Do NOT click any links in the email',
    'Contact your bank directly using their official phone number',
    'Log into your account by typing the bank\'s official URL yourself',
    'Report the email as phishing to your email provider',
    'Check your accounts through the official bank app or website',
  ],
  mistakes: [
    { mistake: 'Using the same password everywhere', why: 'If one account is breached, all your accounts become vulnerable.', consequence: 'A single breach can expose your email, banking, social media, and more.' },
    { mistake: 'Ignoring software updates', why: 'Updates often fix security vulnerabilities that hackers actively exploit.', consequence: 'Your device becomes an easy target for known attacks.' },
    { mistake: 'Clicking links without checking', why: 'Links can lead to fake websites designed to steal your credentials.', consequence: 'Your login information and personal data can be stolen.' },
    { mistake: 'Sharing too much on social media', why: 'Personal details help attackers guess passwords and answer security questions.', consequence: 'Identity theft and account takeover become easier for attackers.' },
    { mistake: 'Using public WiFi without protection', why: 'Public networks can be monitored by anyone on the same network.', consequence: 'Your passwords, messages, and browsing can be intercepted.' },
    { mistake: 'Assuming "it won\'t happen to me"', why: 'Attackers use automated tools to target millions of users randomly.', consequence: 'Complacency leads to weak security practices and successful attacks.' },
  ],
  practices: [
    { title: 'Use unique, strong passwords', description: 'Create different passwords for each account using a mix of letters, numbers, and symbols.', tip: 'Use a password manager to generate and store secure passwords.' },
    { title: 'Enable multi-factor authentication', description: 'Add an extra verification step beyond your password for important accounts.', tip: 'Authenticator apps are more secure than SMS codes.' },
    { title: 'Keep software updated', description: 'Install updates promptly—they often fix serious security vulnerabilities.', tip: 'Enable automatic updates for your operating system and apps.' },
    { title: 'Verify before you trust', description: 'Always verify unexpected requests through official channels, not contact info provided.', tip: 'Type URLs directly instead of clicking links in emails.' },
    { title: 'Back up your data', description: 'Regularly back up important files to protect against data loss from ransomware or hardware failure.', tip: 'Use the 3-2-1 rule: 3 copies, 2 different mediums, 1 offsite.' },
    { title: 'Think before you click', description: 'Pause and consider if a message, link, or download seems legitimate before acting.', tip: 'Ask yourself: Would the real sender communicate this way?' },
  ],
  mythFactCards: [
    { myth: 'Antivirus software protects against everything.', fact: 'Antivirus is helpful but cannot stop all threats, especially new or sophisticated attacks. User awareness is essential.' },
    { myth: 'My data isn\'t valuable to hackers.', fact: 'Everyone has valuable data: personal info, contacts, financial accounts. Attackers target anyone they can.' },
    { myth: 'Mac computers don\'t get viruses.', fact: 'Macs can and do get malware. All devices need security protection and user vigilance.' },
    { myth: 'HTTPS means a website is safe.', fact: 'HTTPS only encrypts the connection—it doesn\'t guarantee the website itself is legitimate or safe.' },
    { myth: 'Hackers only target big companies.', fact: 'Most cyber attacks are automated and target anyone vulnerable. Small businesses and individuals are common targets.' },
    { myth: 'Strong passwords are enough protection.', fact: 'Strong passwords help, but multi-factor authentication, updated software, and safe practices are also essential.' },
  ],
  quizQuestions: [
    { question: 'What does the CIA triad stand for in cybersecurity?', options: ['Central Intelligence Agency', 'Confidentiality, Integrity, Availability', 'Cybersecurity, Internet, Authentication', 'Critical, Important, Alert'], correctAnswer: 1, explanation: 'The CIA triad—Confidentiality, Integrity, and Availability—is the foundational model for information security.' },
    { question: 'What is a vulnerability in cybersecurity terms?', options: ['An attack that has already happened', 'A weakness that could be exploited', 'A security measure', 'A type of malware'], correctAnswer: 1, explanation: 'A vulnerability is any weakness in a system that could be exploited by a threat actor.' },
    { question: 'Which practice provides the BEST protection against credential theft?', options: ['Using complex passwords only', 'Writing passwords in a notebook', 'Multi-factor authentication', 'Changing passwords weekly'], correctAnswer: 2, explanation: 'Multi-factor authentication adds a second layer of protection, making stolen passwords far less useful to attackers.' },
    { question: 'What is "defense in depth"?', options: ['Using very strong passwords', 'Multiple layers of security controls', 'Hiding network cables underground', 'Hiring many security guards'], correctAnswer: 1, explanation: 'Defense in depth uses multiple security layers so that if one fails, others still protect the assets.' },
    { question: 'Why should you avoid clicking links in unexpected emails?', options: ['Links might be broken', 'Links could lead to phishing sites', 'Links load slowly', 'Links might contain ads'], correctAnswer: 1, explanation: 'Links in phishing emails often lead to fake websites designed to steal your credentials or install malware.' },
  ],
  keyTakeaways: [
    'Cybersecurity is everyone\'s responsibility in our connected world.',
    'The CIA triad (Confidentiality, Integrity, Availability) forms the foundation of information security.',
    'Threats exploit vulnerabilities to create risk—understanding each helps you protect yourself.',
    'Layer your defenses: strong passwords + MFA + updates + awareness = better protection.',
    'Always verify unexpected requests through official channels before taking action.',
    'Your personal data is valuable—treat it as an asset worth protecting.',
  ],
  resources: [
    { title: 'NIST Cybersecurity Framework', url: 'https://www.nist.gov/cyberframework', type: 'documentation', description: 'Official US government cybersecurity guidelines' },
    { title: 'CISA Cybersecurity Resources', url: 'https://www.cisa.gov/cybersecurity', type: 'platform', description: 'Free resources from US Cybersecurity Agency' },
    { title: 'Have I Been Pwned', url: 'https://haveibeenpwned.com', type: 'platform', description: 'Check if your accounts have been in data breaches' },
    { title: 'Cybersecurity & Infrastructure Security Agency YouTube', type: 'video', description: 'Educational videos on cybersecurity topics' },
  ],
};

import { additionalLessons } from './additionalLessons';

// Export all lessons
export const fullLessons: Record<string, FullLessonContent> = {
  'cybersecurity-basics': cybersecurityBasicsLesson,
  ...additionalLessons,
};

export const getFullLessonContent = (id: string): FullLessonContent | undefined => {
  return fullLessons[id];
};
