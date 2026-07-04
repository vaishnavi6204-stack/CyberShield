import { FullLessonContent } from './fullLessonContent';

// Password Safety Lesson
export const passwordSafetyLesson: FullLessonContent = {
  id: 'password-safety',
  title: 'Password Safety',
  description: 'Master password creation, management, and multi-factor authentication.',
  readingTime: '10 min read',
  difficulty: 'Beginner',
  overview: `Passwords are your first line of defense against unauthorized access to your accounts. A strong password can mean the difference between staying safe and becoming a victim of identity theft, financial fraud, or account compromise.

Despite their importance, many people still use weak, easily guessable passwords like "password123" or their birthdate. Password reuse makes the problem worse—a single breach can expose all your accounts.

This lesson teaches you how to create strong passwords, use password managers effectively, and implement multi-factor authentication for maximum protection.`,
  whyItMatters: [
    { icon: 'alert', title: 'Password Attacks Are Common', description: 'Billions of passwords are exposed in data breaches each year. Credential stuffing attacks use these to break into other accounts.' },
    { icon: 'shield', title: 'First Line of Defense', description: 'Passwords protect everything—email, banking, social media, work accounts. Weak passwords put everything at risk.' },
    { icon: 'users', title: 'Personal Identity Protection', description: 'Account compromise can lead to identity theft, financial fraud, and impersonation affecting your finances and reputation.' },
    { icon: 'target', title: 'Simple to Improve', description: 'Password security is one of the easiest areas to dramatically improve your overall security posture quickly.' },
  ],
  coreConcepts: [
    { title: 'Password Strength', description: 'Strong passwords use length (12+ characters), complexity (mixed characters), and unpredictability (no personal info or patterns).' },
    { title: 'Password Uniqueness', description: 'Using different passwords for each account prevents credential stuffing attacks from compromising multiple accounts.' },
    { title: 'Password Managers', description: 'Software that generates, stores, and auto-fills strong, unique passwords. You only need to remember one master password.' },
    { title: 'Multi-Factor Authentication', description: 'Requires something you know (password) plus something you have (phone) or are (fingerprint) to access an account.' },
    { title: 'Password Attacks', description: 'Methods include brute force (trying all possibilities), dictionary (common words), and credential stuffing (using breached passwords).' },
    { title: 'Secure Password Storage', description: 'Never store passwords in plain text files, sticky notes, or browser auto-save on shared devices.' },
  ],
  diagramType: 'layers',
  diagramElements: [
    { label: 'Single Password Only', description: 'Weakest protection', color: 'red' },
    { label: 'Password + Security Questions', description: 'Weak additional protection', color: 'yellow' },
    { label: 'Password + SMS Code', description: 'Better protection', color: 'yellow' },
    { label: 'Password + Authenticator App', description: 'Strong protection', color: 'green' },
    { label: 'Password + Hardware Key', description: 'Very strong protection', color: 'green' },
  ],
  scenario: `Your colleague Sarah used the same password "Summer2023!" for her work email, LinkedIn, and Netflix account. Six months later, LinkedIn announced a data breach affecting millions of users.

Within days, cybercriminals used automated tools to try "Summer2023!" on banking sites, social media, and email providers. Because Sarah reused her password, the single breach gave attackers access to multiple accounts.

At work, attackers used her email access to send phishing messages to colleagues, appearing to come from her. Several coworkers clicked malicious links, compromising company systems.`,
  scenarioQuestion: 'What should Sarah have done differently to prevent this cascade of compromises?',
  warningSigns: [
    'Password reused across multiple accounts',
    'Password based on easily guessable pattern (Season+Year+!)',
    'No multi-factor authentication on important accounts',
    'Work and personal accounts sharing the same password',
    'No way to quickly identify which accounts were affected',
  ],
  correctActions: [
    'Use unique, randomly generated passwords for each account',
    'Enable multi-factor authentication on all important accounts',
    'Use a password manager to securely store and auto-fill passwords',
    'Set up breach monitoring to get alerts when accounts are compromised',
    'Have a plan to quickly change passwords when breaches occur',
    'Separate work and personal credentials completely',
  ],
  mistakes: [
    { mistake: 'Using personal information in passwords', why: 'Names, birthdays, and pet names are easily discovered from social media.', consequence: 'Attackers can guess your password by researching you online.' },
    { mistake: 'Reusing passwords across accounts', why: 'One breach exposes all accounts using the same password.', consequence: 'Single breach leads to multiple account compromises.' },
    { mistake: 'Using simple patterns or common words', why: 'Dictionary attacks try common words and patterns first.', consequence: 'Simple passwords are cracked in seconds or minutes.' },
    { mistake: 'Storing passwords in browsers on shared devices', why: 'Anyone using the device can access your saved passwords.', consequence: 'Your accounts are accessible to anyone with device access.' },
    { mistake: 'Sharing passwords via email or text', why: 'Messages can be intercepted or accessed on compromised devices.', consequence: 'Your credentials become exposed to attackers.' },
    { mistake: 'Ignoring password breach alerts', why: 'Prompt action prevents attackers from exploiting stolen credentials.', consequence: 'You give attackers more time to abuse your compromised accounts.' },
  ],
  practices: [
    { title: 'Use a password manager', description: 'Password managers generate and store unique, strong passwords for each account automatically.', tip: 'Popular options include Bitwarden, 1Password, and LastPass.' },
    { title: 'Create passphrases, not passwords', description: 'Use 4+ random words with spaces or separators: "correct-horse-battery-staple" is stronger than "P@ssw0rd!".', tip: 'Length matters more than complexity—longer is better.' },
    { title: 'Enable MFA everywhere possible', description: 'Add multi-factor authentication to all accounts containing personal or financial information.', tip: 'Prefer authenticator apps over SMS codes when available.' },
    { title: 'Check for breach exposure', description: 'Use services like HaveIBeenPwned.com to see if your credentials have been exposed in known breaches.', tip: 'Set up alerts to be notified of future breaches.' },
    { title: 'Use hardware keys for critical accounts', description: 'Hardware security keys (YubiKey) provide the strongest authentication for highly sensitive accounts.', tip: 'Consider hardware keys for email and financial accounts.' },
    { title: 'Never share passwords', description: 'Legitimate services will never ask for your password. If sharing is unavoidable, use a password manager\'s sharing feature.', tip: 'Family password managers allow secure sharing with trusted people.' },
  ],
  mythFactCards: [
    { myth: 'Complex passwords are always better.', fact: 'Long passwords are harder to crack than short complex ones. "correct horse battery staple" beats "Tr0ub4dor&3".' },
    { myth: 'Changing passwords frequently improves security.', fact: 'Forced frequent changes lead to weaker passwords. Only change when compromise is suspected or required.' },
    { myth: 'Password managers are unsafe targets.', fact: 'Password managers encrypt your data and are far more secure than reusing passwords or storing them insecurely.' },
    { myth: 'MFA makes passwords unnecessary.', fact: 'MFA adds protection but passwords still matter. Strong passwords + MFA = best protection.' },
    { myth: 'Writing passwords down is never okay.', fact: 'A secure notebook stored safely can be acceptable for some users; it\'s better than reusing passwords.' },
    { myth: 'You\'re safe if you use special characters.', fact: 'Common substitutions like @ for a are well-known to attackers. Randomness matters more.' },
  ],
  quizQuestions: [
    { question: 'What is the minimum recommended length for a strong password?', options: ['6 characters', '8 characters', '12 characters', '4 characters'], correctAnswer: 2, explanation: '12+ characters is now recommended. Each additional character exponentially increases the combinations.' },
    { question: 'What is credential stuffing?', options: ['Creating strong passwords', 'Using breached credentials on multiple sites', 'A type of password manager', 'Government password regulations'], correctAnswer: 1, explanation: 'Credential stuffing attacks try stolen username/password combinations on many websites to find accounts using the same credentials.' },
    { question: 'Which is the strongest password?', options: ['P@ssw0rd', 'John1985', 'correct-horse-battery-staple', 'qwerty123'], correctAnswer: 2, explanation: 'Long random-word passphrases are both easier to remember and harder to crack than short complex passwords.' },
    { question: 'Why should you use unique passwords for each account?', options: ['It\'s easier to remember', 'To prevent all accounts being compromised from one breach', 'Websites require it', 'To get more password reset emails'], correctAnswer: 1, explanation: 'Unique passwords ensure that even if one account is breached, attackers cannot access your other accounts.' },
    { question: 'What should you do if you receive a breach alert?', options: ['Ignore it', 'Wait and see if anything happens', 'Change that password immediately and check other accounts', 'Delete the email'], correctAnswer: 2, explanation: 'Act immediately to change the exposed password everywhere you used it, and enable MFA on affected accounts.' },
  ],
  keyTakeaways: [
    'Length beats complexity: longer passwords are harder to crack than short, complex ones.',
    'Never reuse passwords—one breach should not compromise multiple accounts.',
    'Password managers are essential for managing unique, strong passwords for every account.',
    'Multi-factor authentication dramatically increases account security beyond passwords alone.',
    'Passphrases of random words are both memorable and highly secure.',
    'Act immediately on breach alerts to prevent credential abuse.',
  ],
  resources: [
    { title: 'Have I Been Pwned', url: 'https://haveibeenpwned.com', type: 'platform', description: 'Check if your credentials have been exposed in known data breaches' },
    { title: 'Bitwarden Password Manager', url: 'https://bitwarden.com', type: 'platform', description: 'Free, open-source password manager for all devices' },
    { title: 'NIST Password Guidelines', url: 'https://pages.nist.gov/800-63-3/sp800-63b.html', type: 'documentation', description: 'Official US government password standards' },
    { title: 'XKCD Password Strength Comic', url: 'https://xkcd.com/936/', type: 'article', description: 'Classic explanation of why passphrases beat complex passwords' },
  ],
};

// Phishing Awareness Lesson
export const phishingAwarenessLesson: FullLessonContent = {
  id: 'phishing-awareness',
  title: 'Phishing Awareness',
  description: 'Learn to identify phishing attacks, fake websites, and social engineering tactics.',
  readingTime: '10 min read',
  difficulty: 'Beginner',
  overview: `Phishing is one of the most common and dangerous cyber threats you will encounter. It's a type of social engineering attack where criminals impersonate trusted entities—like banks, companies, or colleagues—to trick you into revealing sensitive information or clicking malicious links.

Phishing attacks are growing more sophisticated every year. They no longer contain obvious spelling errors or suspicious sender addresses. Modern phishing uses legitimate-looking emails, cloned websites, and psychological manipulation to appear trustworthy.

Understanding how phishing works and recognizing warning signs is your best defense against these attacks.`,
  whyItMatters: [
    { icon: 'alert', title: 'Most Common Attack Vector', description: 'Over 90% of successful data breaches start with a phishing attack. It\'s the #1 entry point for hackers.' },
    { icon: 'shield', title: 'Human Firewall', description: 'Technical controls can\'t stop all phishing. Your ability to recognize threats is the critical last line of defense.' },
    { icon: 'users', title: 'Targets Everyone', description: 'No one is too small to be targeted. Attackers use automated tools to target millions of potential victims.' },
    { icon: 'target', title: 'Evolving Tactics', description: 'Attackers adapt to new awareness. Learning current phishing techniques helps you stay protected.' },
  ],
  coreConcepts: [
    { title: 'Email Phishing', description: 'Fraudulent emails impersonating trusted entities to steal credentials or install malware. Most common phishing method.' },
    { title: 'Spear Phishing', description: 'Targeted attacks aimed at specific individuals using personal information to appear legitimate.' },
    { title: 'Smishing (SMS Phishing)', description: 'Phishing via text message, often pretending to be delivery services, banks, or government agencies.' },
    { title: 'Vishing (Voice Phishing)', description: 'Phone calls from attackers pretending to be tech support, government, or business representatives.' },
    { title: 'Clone Phishing', description: 'Attackers copy legitimate emails and replace links/attachments with malicious versions.' },
    { title: 'Social Engineering', description: 'Psychological manipulation techniques used to pressure, confuse, or build trust with victims.' },
  ],
  diagramType: 'attack',
  diagramElements: [
    { label: '1. Attacker Creates Fake Email', color: 'red' },
    { label: '2. Victim Receives Email', color: 'yellow' },
    { label: '3. Clicks Malicious Link', color: 'yellow' },
    { label: '4. Enters Credentials', color: 'red' },
    { label: '5. Data Stolen', color: 'red' },
  ],
  scenario: `You receive a text message at 9:45 PM on a Friday:

"USPS: Package delivery failed. Address correction needed. Confirm here: usps-delivery-notice.com/tracking (Reply STOP to opt out)"

You weren't expecting a package, but your birthday is coming up and family often sends gifts without telling you. The link looks almost official. Should you click it?`,
  scenarioQuestion: 'What warning signs indicate this is a phishing attempt?',
  warningSigns: [
    'Unexpected message about a package you weren\'t tracking',
    'Domain name is slightly off (usps-delivery-notice.com vs usps.com)',
    'Creates urgency on a Friday evening when you might be distracted',
    'Generic opt-out text (Reply STOP) is common in mass phishing',
    'Shortened or suspicious URL structure',
    'No verification code or tracking number provided',
  ],
  correctActions: [
    'Do NOT click the link',
    'Go directly to USPS.com and check by entering tracking number',
    'Check the official USPS app if you use it',
    'Delete the message',
    'Forward phishing texts to 7726 (SPAM) to report',
    'If you did click, scan your device for malware and change any entered passwords',
  ],
  mistakes: [
    { mistake: 'Clicking links in unexpected messages', why: 'Links lead to fake sites designed to steal credentials or install malware.', consequence: 'Your accounts and device become compromised.' },
    { mistake: 'Replying to ask "is this real?"', why: 'Replies confirm your phone number/email is active, leading to more attacks.', consequence: 'You mark yourself as a target for future phishing.' },
    { mistake: 'Calling numbers in suspicious messages', why: 'Attackers operate fake support lines to extract personal information.', consequence: 'You give information directly to attackers.' },
    { mistake: 'Assuming urgency means legitimacy', why: 'Attackers create false urgency to pressure quick, unthinking action.', consequence: 'You act before verifying authenticity.' },
    { mistake: 'Trusting "official" graphics and branding', why: 'Attackers easily copy logos, layouts, and language from real companies.', consequence: 'Professional appearance doesn\'t guarantee legitimacy.' },
    { mistake: 'Thinking you\'re not important enough to target', why: 'Mass phishing targets everyone. You don\'t need to be "important" to be a victim.', consequence: 'You let your guard down and become vulnerable.' },
  ],
  practices: [
    { title: 'Verify through official channels', description: 'Instead of clicking links, go directly to official websites or apps to check claims.', tip: 'Bookmark important sites to avoid typing URLs incorrectly.' },
    { title: 'Check the sender carefully', description: 'Examine email addresses and phone numbers, not just display names which can be spoofed.', tip: 'Look for misspellings in domains (arnazon.com vs amazon.com).' },
    { title: 'Hover before clicking', description: 'Hover over links to see the actual destination URL before clicking.', tip: 'Links should go to official domains, not random strings or .xyz sites.' },
    { title: 'Slow down when pressured', description: 'Urgency is a manipulation tactic. Take a breath and verify through other means.', tip: 'Legitimate organizations don\'t threaten immediate suspension.' },
    { title: 'Use multi-factor authentication', description: 'MFA protects you even if your password is stolen through phishing.', tip: 'Push-notification MFA lets you deny unauthorized login attempts.' },
    { title: 'Report phishing attempts', description: 'Forward phishing emails to report@phishing.gov and texts to 7726.', tip: 'Reporting helps protect others and improve filtering systems.' },
  ],
  mythFactCards: [
    { myth: 'Phishing emails always have spelling errors.', fact: 'Modern phishing is professionally crafted with perfect grammar, legitimate-looking branding, and personalized information.' },
    { myth: 'Only uneducated people fall for phishing.', fact: 'Highly educated professionals are frequent victims. Phishing exploits psychology, not intelligence.' },
    { myth: 'I\'d know if I was being phished.', fact: 'Sophisticated phishing is designed to fool anyone. Overconfidence is one of the biggest risk factors.' },
    { myth: 'Only email can be used for phishing.', fact: 'Phishing comes via SMS, phone calls, social media, messaging apps, and even QR codes.' },
    { myth: 'Attachments from contacts are always safe.', fact: 'Compromised accounts send malicious attachments. Always verify unexpected attachments.' },
    { myth: 'Antivirus will protect me from phishing.', fact: 'Antivirus cannot stop you from entering credentials on a fake website you chose to visit.' },
  ],
  quizQuestions: [
    { question: 'What is the most common entry point for successful cyber attacks?', options: ['Software vulnerabilities', 'Phishing emails', 'Weak WiFi', 'Outdated browsers'], correctAnswer: 1, explanation: 'Over 90% of successful data breaches begin with phishing, making it the most critical threat to understand.' },
    { question: 'Which is a warning sign of phishing?', options: ['Your name in the greeting', 'Urgent threats requiring immediate action', 'Correct company logo', 'HTTPS in the URL'], correctAnswer: 1, explanation: 'Urgency and threats are manipulation tactics. Real companies don\'t threaten immediate action.' },
    { question: 'What should you do if you receive a suspicious delivery notification?', options: ['Click the link to check', 'Reply to verify it\'s real', 'Go directly to the official site to check', 'Forward to friends'], correctAnswer: 2, explanation: 'Always verify by going to official sites directly, never through links in unexpected messages.' },
    { question: 'What is spear phishing?', options: ['Random attacks sent to millions', 'Targeted attacks aimed at specific individuals', 'Phishing via phone calls', 'Fishing with a spear'], correctAnswer: 1, explanation: 'Spear phishing targets specific individuals using personal information to appear more legitimate.' },
    { question: 'How can MFA protect you from phishing?', options: ['It prevents you from clicking links', 'It makes your password stronger', 'It protects accounts even if passwords are stolen', 'It identifies phishing emails'], correctAnswer: 2, explanation: 'MFA requires a second factor, so stolen passwords alone are not enough to access your accounts.' },
  ],
  keyTakeaways: [
    'Phishing is the #1 way attackers gain access—learning to recognize it is essential.',
    'Check sender addresses carefully and hover over links before clicking.',
    'Urgency and threats are manipulation tactics—slow down and verify.',
    'Verify unexpected requests through official channels, not message-provided contact info.',
    'Professional appearance doesn\'t equal legitimacy—attackers copy branding perfectly.',
    'MFA provides crucial protection even if you accidentally provide your password.',
  ],
  resources: [
    { title: 'Report Phishing to CISA', url: 'https://www.cisa.gov/report-phishing', type: 'platform', description: 'Official US government phishing reporting' },
    { title: 'Phishing Quiz by Google', url: 'https://phishingquiz.withgoogle.com', type: 'platform', description: 'Test your phishing detection skills' },
    { title: 'FBI Internet Crime Complaint Center', url: 'https://www.ic3.gov', type: 'platform', description: 'Report internet crimes and scams' },
    { title: 'Anti-Phishing Working Group', url: 'https://apwg.org', type: 'documentation', description: 'Global coalition tracking phishing trends' },
  ],
};

export const additionalLessons = {
  'password-safety': passwordSafetyLesson,
  'phishing-awareness': phishingAwarenessLesson,
};
