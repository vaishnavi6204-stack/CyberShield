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

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  content: string;
  keyTerms: { term: string; definition: string }[];
  realLifeExample: string;
  dosAndDonts: { dos: string[]; donts: string[] };
  quiz: QuizQuestion[];
}

export interface Module {
  id: string;
  title: string;
  description: string;
  duration: string;
  lessons: number;
  icon: typeof Shield;
  color: string;
  lessonId: string;
}

export const modules: Module[] = [
  {
    id: 'basics',
    title: 'Cybersecurity Basics',
    description: 'Learn fundamental concepts of digital security, threat types, and protection strategies.',
    duration: '2 hours',
    lessons: 8,
    icon: Shield,
    color: 'cyber-blue',
    lessonId: 'cybersecurity-basics',
  },
  {
    id: 'network',
    title: 'Network Security',
    description: 'Understand how networks work and how to protect data as it travels across the internet.',
    duration: '3 hours',
    lessons: 12,
    icon: Network,
    color: 'cyber-cyan',
    lessonId: 'network-security',
  },
  {
    id: 'web',
    title: 'Web Security',
    description: 'Explore website vulnerabilities and learn how to browse the web safely.',
    duration: '2.5 hours',
    lessons: 10,
    icon: Globe,
    color: 'cyber-green',
    lessonId: 'web-security',
  },
  {
    id: 'passwords',
    title: 'Password Safety',
    description: 'Master password creation, management, and multi-factor authentication.',
    duration: '1 hour',
    lessons: 5,
    icon: Key,
    color: 'yellow-400',
    lessonId: 'password-safety',
  },
  {
    id: 'phishing',
    title: 'Phishing Awareness',
    description: 'Identify phishing attacks, fake websites, and social engineering tactics.',
    duration: '1.5 hours',
    lessons: 6,
    icon: Fish,
    color: 'red-400',
    lessonId: 'phishing-awareness',
  },
  {
    id: 'malware',
    title: 'Malware & Threats',
    description: 'Recognize viruses, ransomware, spyware, and other malicious software.',
    duration: '2 hours',
    lessons: 8,
    icon: Bug,
    color: 'purple-400',
    lessonId: 'malware-threats',
  },
  {
    id: 'ethics',
    title: 'Cyber Laws & Ethics',
    description: 'Understand legal frameworks and ethical responsibilities in cybersecurity.',
    duration: '1.5 hours',
    lessons: 6,
    icon: Scale,
    color: 'orange-400',
    lessonId: 'cyber-laws-ethics',
  },
  {
    id: 'ethical-hacking',
    title: 'Ethical Hacking Basics',
    description: 'Introduction to penetration testing and responsible security research.',
    duration: '4 hours',
    lessons: 15,
    icon: Terminal,
    color: 'emerald-400',
    lessonId: 'ethical-hacking',
  },
];

export const lessons: Record<string, Lesson> = {
  'cybersecurity-basics': {
    id: 'cybersecurity-basics',
    title: 'Cybersecurity Basics',
    description: 'Learn the fundamental concepts of protecting your digital life.',
    content: `
Cybersecurity is the practice of protecting systems, networks, and programs from digital attacks. These attacks typically aim to access, change, or destroy sensitive information, extort money from users, or interrupt normal business processes.

In today's connected world, cybersecurity is everyone's responsibility. Whether you're checking email, shopping online, or just browsing social media, understanding basic security principles can protect you from becoming a victim of cybercrime.

The three main goals of cybersecurity are known as the CIA triad:
- **Confidentiality**: Ensuring that information is only accessible to those authorized to view it
- **Integrity**: Maintaining the accuracy and completeness of data
- **Availability**: Ensuring authorized users have access to information when they need it
    `,
    keyTerms: [
      { term: 'Threat', definition: 'Any potential danger that could exploit a vulnerability' },
      { term: 'Vulnerability', definition: 'A weakness in a system that could be exploited' },
      { term: 'Risk', definition: 'The potential for loss when a threat exploits a vulnerability' },
      { term: 'Security Control', definition: 'A measure taken to reduce security risks' },
      { term: 'CIA Triad', definition: 'The three core principles of cybersecurity: Confidentiality, Integrity, Availability' },
    ],
    realLifeExample: `Imagine you're at a coffee shop using free public WiFi to check your bank account. Without proper security measures, a cybercriminal sitting nearby could potentially intercept your data as it travels through the unsecured network.

This is why cybersecurity awareness matters. Simple actions like:
- Using a VPN on public networks
- Only accessing sensitive sites on secure, private connections
- Checking for HTTPS in the browser address bar

These practices can protect your financial information from being stolen.`,
    dosAndDonts: {
      dos: [
        'Keep your software and operating system updated',
        'Use strong, unique passwords for each account',
        'Enable multi-factor authentication when available',
        'Back up important data regularly',
        'Verify the authenticity of requests for information',
      ],
      donts: [
        'Click on links or downloads from unknown sources',
        'Share personal information on unsecured websites',
        'Use public WiFi for sensitive transactions without a VPN',
        'Ignore software update notifications',
        'Use the same password across multiple accounts',
      ],
    },
    quiz: [
      {
        question: 'What are the three main goals of cybersecurity known as?',
        options: ['The Security Model', 'The CIA Triad', 'The Protection Triangle', 'The Safety Standard'],
        correctAnswer: 1,
        explanation: 'The CIA Triad stands for Confidentiality, Integrity, and Availability - the three core principles of cybersecurity.',
      },
      {
        question: 'What is a vulnerability in cybersecurity terms?',
        options: ['An attack that has already happened', 'A weakness that could be exploited', 'A security measure', 'A type of malware'],
        correctAnswer: 1,
        explanation: 'A vulnerability is a weakness or flaw in a system that could potentially be exploited by a threat actor.',
      },
      {
        question: 'Why is it important to use unique passwords for each account?',
        options: ['To remember them more easily', 'To prevent all accounts being compromised if one is hacked', 'To share accounts with friends', 'To make typing faster'],
        correctAnswer: 1,
        explanation: 'Using unique passwords prevents credential stuffing attacks where hackers try compromised passwords on multiple sites.',
      },
      {
        question: 'What should you do before entering sensitive information on a website?',
        options: ['Check if it has a flashy design', 'Verify the URL starts with HTTPS', 'Make sure it has lots of ads', 'Disable your antivirus'],
        correctAnswer: 1,
        explanation: 'HTTPS encrypts data between your browser and the website, protecting sensitive information from interception.',
      },
      {
        question: 'How often should you back up important data?',
        options: ['Once a year', 'Only when you get a new computer', 'Regularly, based on how often data changes', 'Never, backups are unnecessary'],
        correctAnswer: 2,
        explanation: 'Regular backups protect against data loss from ransomware, hardware failure, or accidental deletion.',
      },
    ],
  },

  'network-security': {
    id: 'network-security',
    title: 'Network Security',
    description: 'Understanding how data travels and keeping it safe along the way.',
    content: `
Network security involves policies and practices designed to prevent and monitor unauthorized access, misuse, modification, or denial of a computer network and its resources.

Every time you connect to the internet, your data travels through multiple networks and devices before reaching its destination. Understanding this journey helps you protect your information.

Key concepts in network security:
- **IP Address**: A unique identifier for devices on a network
- **Firewall**: A security system that monitors and controls network traffic
- **Router**: A device that directs data between networks
- **VPN (Virtual Private Network)**: Creates a secure, encrypted connection over the internet

When you send data across the internet, it's broken into small packets. These packets travel independently and are reassembled at the destination. Without encryption, anyone along the path could potentially read your data.
    `,
    keyTerms: [
      { term: 'IP Address', definition: 'A unique numerical identifier assigned to each device on a network' },
      { term: 'Firewall', definition: 'A security device or software that monitors and filters network traffic' },
      { term: 'VPN', definition: 'Virtual Private Network - creates encrypted connections for secure data transmission' },
      { term: 'Encryption', definition: 'Converting data into a code to prevent unauthorized access' },
      { term: 'Packet', definition: 'A small unit of data transmitted over a network' },
    ],
    realLifeExample: `Think about sending a letter through the postal service. The letter passes through multiple hands - your mailbox, the post office, trucks, sorting facilities, and finally the recipient's mailbox.

Similarly, your internet data passes through:
- Your home router
- Your internet service provider (ISP)
- Various network nodes and servers
- The destination's network

Without encryption, anyone along this path could potentially read your data - just like postal workers could read a postcard. Using HTTPS and VPNs is like sealing your letter in an envelope and sending it through a secure private courier.`,
    dosAndDonts: {
      dos: [
        'Use a VPN when connecting to public WiFi',
        'Keep your router firmware updated',
        'Use strong passwords for your WiFi network',
        'Enable firewall protection on your devices',
        'Check that websites use HTTPS before entering data',
      ],
      donts: [
        'Connect to unknown or unsecured public networks',
        'Share your WiFi password with strangers',
        'Ignore security warnings from your browser',
        'Use the default password on your router',
        'Send sensitive data over unencrypted connections',
      ],
    },
    quiz: [
      {
        question: 'What is a firewall in network security?',
        options: ['A physical barrier for servers', 'Software or hardware that monitors and filters network traffic', 'A type of antivirus', 'A backup system'],
        correctAnswer: 1,
        explanation: 'A firewall acts as a barrier between trusted and untrusted networks, controlling what traffic can pass through.',
      },
      {
        question: 'Why should you use a VPN on public WiFi?',
        options: ['To access blocked websites', 'To encrypt your internet connection and protect your data', 'To make your connection faster', 'To hide your IP address only'],
        correctAnswer: 1,
        explanation: 'VPNs encrypt your data, protecting it from being intercepted on unsecured public networks.',
      },
      {
        question: 'What does HTTPS indicate about a website?',
        options: ['The website is popular', 'The connection is encrypted and secure', 'The website is fast', 'The website has no ads'],
        correctAnswer: 1,
        explanation: 'HTTPS (HTTP Secure) means data between your browser and the website is encrypted.',
      },
      {
        question: 'What is an IP address?',
        options: ['A website URL', 'A unique identifier for devices on a network', 'A type of password', 'An email address'],
        correctAnswer: 1,
        explanation: 'An IP address is a unique numerical label assigned to each device connected to a computer network.',
      },
      {
        question: 'Which is safer for entering banking information?',
        options: ['Public library WiFi', 'Your home WiFi network', 'Coffee shop WiFi', 'Airport free WiFi'],
        correctAnswer: 1,
        explanation: 'Your home WiFi network is more secure as you control the security settings and know who has access.',
      },
    ],
  },

  'web-security': {
    id: 'web-security',
    title: 'Web Security',
    description: 'Browsing safely and protecting yourself from web-based threats.',
    content: `
Web security focuses on protecting websites, web applications, and the users who interact with them. As we spend more time online for work, shopping, banking, and socializing, understanding web security becomes essential.

Common web security threats include:
- **Malicious websites**: Sites designed to steal information or install malware
- **Cross-site scripting (XSS)**: Attacks that inject malicious scripts into websites
- **SQL injection**: Attacks targeting website databases
- **Man-in-the-middle attacks**: Intercepting communication between you and a website
- **Drive-by downloads**: Malware that downloads without your knowledge

The good news is that modern browsers and security practices can protect you from most of these threats. Learning to identify secure websites and avoid risky behavior is key to staying safe online.
    `,
    keyTerms: [
      { term: 'HTTPS', definition: 'HyperText Transfer Protocol Secure - encrypted version of HTTP' },
      { term: 'SSL/TLS Certificate', definition: 'Digital certificate that authenticates a website and enables encryption' },
      { term: 'XSS', definition: 'Cross-Site Scripting - a vulnerability that allows attackers to inject malicious scripts' },
      { term: 'Phishing Site', definition: 'A fake website designed to steal credentials or personal information' },
      { term: 'Browser Sandbox', definition: 'Security mechanism that isolates web content from the system' },
    ],
    realLifeExample: `You receive an email saying your Netflix subscription is expiring. It contains a link to "netflix-billing.com" to update your payment information.

Red flags you should notice:
- The URL is not the official netflix.com
- The email creates urgency
- It asks for payment information

By hovering over the link (without clicking), checking the actual URL, and comparing it to the real Netflix site, you can avoid becoming a victim of credential theft.`,
    dosAndDonts: {
      dos: [
        'Always check the URL before entering sensitive information',
        'Look for the padlock icon indicating HTTPS',
        'Bookmark important sites to avoid fake copies',
        'Keep your browser updated',
        'Use a reputable password manager',
      ],
      donts: [
        'Click on links in suspicious emails',
        'Enter passwords on websites that look different than usual',
        'Ignore browser security warnings',
        'Download files from untrusted websites',
        'Use auto-fill for sensitive information on public computers',
      ],
    },
    quiz: [
      {
        question: 'What does the padlock icon in your browser address bar indicate?',
        options: ['The website is popular', 'The connection to the website is encrypted', 'The website has no viruses', 'The website is government-approved'],
        correctAnswer: 1,
        explanation: 'The padlock icon indicates that the website is using HTTPS encryption to protect data in transit.',
      },
      {
        question: 'Before entering your password on a website, what should you check?',
        options: ['That the website has images', 'The URL is correct and uses HTTPS', 'The website loads quickly', 'The website has many ads'],
        correctAnswer: 1,
        explanation: 'Always verify the URL matches the legitimate site and uses HTTPS to ensure you are not on a phishing site.',
      },
      {
        question: 'What is a common sign of a phishing website?',
        options: ['The URL looks slightly different from the real site', 'It loads very fast', 'It has HTTPS', 'It has many images'],
        correctAnswer: 0,
        explanation: 'Phishing sites often use URLs that look similar to legitimate sites with small variations.',
      },
      {
        question: 'Why should you keep your browser updated?',
        options: ['To get new features only', 'Security patches protect against known vulnerabilities', 'Updates make browsing faster', 'Updates add more ads'],
        correctAnswer: 1,
        explanation: 'Browser updates often include critical security patches that protect against known vulnerabilities.',
      },
      {
        question: 'What should you do if your browser shows a security warning?',
        options: ['Ignore it and continue', 'Click through quickly', 'Heed the warning and avoid the site', 'Refresh the page'],
        correctAnswer: 2,
        explanation: 'Browser security warnings indicate potential threats. Taking them seriously protects your device and data.',
      },
    ],
  },

  'password-safety': {
    id: 'password-safety',
    title: 'Password Safety',
    description: 'Creating and managing strong passwords to protect your accounts.',
    content: `
Passwords are your first line of defense against unauthorized access to your accounts. A strong password can make the difference between staying safe and becoming a victim of identity theft or account compromise.

The problem is that many people still use weak, easily guessable passwords. Common bad passwords include "123456", "password", "qwerty", and names of family members or pets.

Characteristics of a strong password:
- **Length**: At least 12 characters (longer is better)
- **Complexity**: Mix of uppercase, lowercase, numbers, and symbols
- **Unpredictability**: Avoid common words, patterns, or personal information
- **Uniqueness**: Different for each account

The best approach is to use a password manager - software that generates and securely stores strong, unique passwords for all your accounts. You only need to remember one master password.
    `,
    keyTerms: [
      { term: 'Password Manager', definition: 'Software that securely stores and generates strong passwords' },
      { term: 'Two-Factor Authentication', definition: 'Security method requiring two forms of identification to access an account' },
      { term: 'Credential Stuffing', definition: 'Attack where stolen credentials are tried on multiple websites' },
      { term: 'Brute Force Attack', definition: 'Method of trying all possible combinations to guess a password' },
      { term: 'Dictionary Attack', definition: 'Method of trying common words and variations to guess passwords' },
    ],
    realLifeExample: `Meet Sarah. She used the same password "SaraHot123" for her email, social media, and bank account. When a website she used suffered a data breach, her password was leaked.

Within hours, criminals used automated tools to try "SaraHot123" on banking sites, social media, and email. Because she reused passwords, a single breach compromised all her accounts.

If Sarah had used:
- Unique passwords for each account
- A password manager to generate strong passwords
- Two-factor authentication

The breach would only have affected one account, and the criminals would have been blocked by 2FA on others.`,
    dosAndDonts: {
      dos: [
        'Use a password manager to generate and store passwords',
        'Enable two-factor authentication on all important accounts',
        'Make passwords at least 12 characters long',
        'Use passphrases (example: "CoFfee$hop2024!Rain")',
        'Change passwords immediately if you suspect a breach',
      ],
      donts: [
        'Reuse the same password across multiple accounts',
        'Use personal information like birthdays or names',
        'Share passwords through email or text',
        'Use common words or sequences (password123, qwerty)',
        'Store passwords in plain text files or sticky notes',
      ],
    },
    quiz: [
      {
        question: 'What is the minimum recommended length for a strong password?',
        options: ['6 characters', '8 characters', '12 characters', '4 characters'],
        correctAnswer: 2,
        explanation: '12 characters is the minimum recommended length. Longer passwords are exponentially harder to crack.',
      },
      {
        question: 'What is credential stuffing?',
        options: ['Creating new accounts', 'Using stolen credentials on multiple websites', 'Generating strong passwords', 'Two-factor authentication'],
        correctAnswer: 1,
        explanation: 'Credential stuffing is when attackers try stolen usernames and passwords on multiple sites, exploiting password reuse.',
      },
      {
        question: 'Why should you use a password manager?',
        options: ['To remember only one password', 'To generate and securely store unique strong passwords', 'To share passwords with friends', 'To make passwords shorter'],
        correctAnswer: 1,
        explanation: 'Password managers generate strong, unique passwords and store them securely, eliminating the need to remember dozens of passwords.',
      },
      {
        question: 'What makes two-factor authentication more secure?',
        options: ['It requires two passwords', 'It requires something you know and something you have', 'It makes login faster', 'It uses only biometrics'],
        correctAnswer: 1,
        explanation: '2FA combines two different factors - something you know (password) with something you have (phone) or are (fingerprint).',
      },
      {
        question: 'Which is an example of a strong passphrase?',
        options: ['password123', 'CoFfee$hop2024!Rain', 'John1980', 'qwerty'],
        correctAnswer: 1,
        explanation: '"CoFfee$hop2024!Rain" is long, uses mixed case, numbers, and symbols, and is not based on personal information.',
      },
    ],
  },

  'phishing-awareness': {
    id: 'phishing-awareness',
    title: 'Phishing Awareness',
    description: 'Recognizing and avoiding phishing attempts that try to steal your information.',
    content: `
Phishing is one of the most common and dangerous cyber threats. It's a type of social engineering attack where criminals impersonate trusted entities to trick you into revealing sensitive information like passwords, credit card numbers, or personal details.

Phishing attacks can come through:
- **Email**: Fake messages appearing to be from banks, companies, or colleagues
- **Phone calls**: Callers claiming to be tech support, IRS, or other authorities
- **Text messages (Smishing)**: Messages with malicious links or urgent requests
- **Fake websites**: Counterfeit sites that look like legitimate ones

The key to avoiding phishing is learning to recognize the warning signs and taking time to verify unexpected requests before responding or clicking links.
    `,
    keyTerms: [
      { term: 'Phishing', definition: 'Fraudulent attempt to obtain sensitive information by disguising as a trustworthy entity' },
      { term: 'Spear Phishing', definition: 'Targeted phishing attack directed at specific individuals' },
      { term: 'Social Engineering', definition: 'Manipulating people into giving up confidential information' },
      { term: 'Smishing', definition: 'Phishing attacks sent via SMS text messages' },
      { term: 'Clone Phishing', definition: 'Attack where a legitimate email is copied with malicious link replacements' },
    ],
    realLifeExample: `You receive an email that appears to be from your bank:

"Dear Valued Customer, We detected unusual activity in your account. Click here immediately to verify your identity or your account will be suspended within 24 hours."

Warning signs:
- Creates urgency and fear
- Generic greeting (not your name)
- Asks you to click a link
- Threatens negative consequences

Safe response:
- Don't click the link
- Contact your bank directly using the phone number on your card
- Log into your account by typing the bank's official URL yourself

This approach lets you verify if there really is an issue without risking a phishing trap.`,
    dosAndDonts: {
      dos: [
        'Verify unexpected requests through official channels',
        'Check email sender addresses carefully',
        'Hover over links to preview URLs before clicking',
        'Report suspicious emails to your email provider',
        'Enable email spam filtering',
      ],
      donts: [
        'Click links or open attachments in unexpected emails',
        'Provide personal information via email',
        'Trust urgent requests without verification',
        'Assume official-looking emails are legitimate',
        'Use contact information provided in suspicious emails',
      ],
    },
    quiz: [
      {
        question: 'What is phishing?',
        options: ['A fishing technique used online', 'A fraudulent attempt to steal information by impersonating trusted sources', 'A type of computer virus', 'A way to catch hackers'],
        correctAnswer: 1,
        explanation: 'Phishing is a social engineering attack where criminals pretend to be trustworthy entities to steal sensitive information.',
      },
      {
        question: 'Which is a common sign of a phishing email?',
        options: ['Clear company branding', 'Urgent language creating pressure to act quickly', 'Addressed to you by name', 'Contains a valid signature'],
        correctAnswer: 1,
        explanation: 'Phishing emails often create false urgency to pressure victims into acting without thinking.',
      },
      {
        question: 'What should you do if you receive a suspicious email from your bank?',
        options: ['Click the link to check your account', 'Reply with your information', 'Contact the bank using official contact details', 'Forward it to friends'],
        correctAnswer: 2,
        explanation: 'Always verify by contacting the bank directly through official channels, not by using information in the suspicious email.',
      },
      {
        question: 'What is spear phishing?',
        options: ['Phishing targeting fish enthusiasts', 'Phishing aimed at specific individuals', 'Phishing via phone calls', 'Phishing using viruses'],
        correctAnswer: 1,
        explanation: 'Spear phishing is a targeted attack directed at specific individuals, often using personalized information.',
      },
      {
        question: 'Before clicking a link in an email, what should you do?',
        options: ['Click it immediately', 'Hover over it to preview the actual URL', 'Forward the email', 'Reply asking if it\'s safe'],
        correctAnswer: 1,
        explanation: 'Hovering over a link shows the actual destination URL, helping you identify mismatched or malicious links.',
      },
    ],
  },

  'malware-threats': {
    id: 'malware-threats',
    title: 'Malware & Threats',
    description: 'Understanding different types of malicious software and how to protect against them.',
    content: `
Malware (malicious software) is any software designed to harm, exploit, or compromise computer systems. Understanding the different types of malware helps you recognize threats and take appropriate protective measures.

Common types of malware:
- **Viruses**: Attach themselves to legitimate programs and spread when the program runs
- **Worms**: Self-replicating programs that spread without user action
- **Trojans**: Disguise as legitimate software but perform malicious actions
- **Ransomware**: Encrypts your files and demands payment for decryption
- **Spyware**: Secretly monitors and collects your information
- **Adware**: Displays unwanted advertisements, sometimes tracking behavior

Malware can enter your system through:
- Email attachments
- Downloaded files from untrusted sources
- Infected websites (drive-by downloads)
- Infected USB drives
- Software vulnerabilities
    `,
    keyTerms: [
      { term: 'Malware', definition: 'Software designed to harm, exploit, or compromise computer systems' },
      { term: 'Ransomware', definition: 'Malware that encrypts files and demands payment for decryption' },
      { term: 'Trojan Horse', definition: 'Malware disguised as legitimate software' },
      { term: 'Spyware', definition: 'Software that secretly monitors user activity and collects information' },
      { term: 'Drive-by Download', definition: 'Malware that downloads without user knowledge when visiting a website' },
    ],
    realLifeExample: `In 2021, a major ransomware attack affected a US fuel pipeline company. Attackers gained access through a compromised password and deployed ransomware that encrypted company data.

The company had to shut down operations for days, causing fuel shortages across the East Coast. They eventually paid approximately $4.4 million in ransom to restore operations.

This incident shows:
- The real-world impact of malware attacks
- The importance of strong passwords and multi-factor authentication
- Why backups are critical for recovery
- How malware can affect critical infrastructure and real people`,
    dosAndDonts: {
      dos: [
        'Use reputable antivirus software and keep it updated',
        'Keep your operating system and software updated',
        'Backup important files regularly',
        'Only download from official sources',
        'Scan all downloaded files before opening',
      ],
      donts: [
        'Click on pop-up warnings claiming your computer is infected',
        'Disable your antivirus protection',
        'Download cracked or pirated software',
        'Open email attachments from unknown senders',
        'Pay ransomware demands without professional guidance',
      ],
    },
    quiz: [
      {
        question: 'What is ransomware?',
        options: ['Software that speeds up your computer', 'Malware that encrypts files and demands payment', 'A legitimate backup tool', 'An antivirus program'],
        correctAnswer: 1,
        explanation: 'Ransomware is a type of malware that encrypts a victim\'s files and demands payment in exchange for the decryption key.',
      },
      {
        question: 'How does a Trojan horse malware work?',
        options: ['It spreads automatically through networks', 'It disguises itself as legitimate software', 'It\'s a type of antivirus', 'It only affects Mac computers'],
        correctAnswer: 1,
        explanation: 'Trojan horses appear to be legitimate software but perform malicious actions when executed.',
      },
      {
        question: 'What is a drive-by download?',
        options: ['Downloading from official sites', 'Malware downloaded without your knowledge from a website', 'A fast download speed', 'A legal software download'],
        correctAnswer: 1,
        explanation: 'Drive-by downloads occur when malware is automatically downloaded when you visit a compromised or malicious website.',
      },
      {
        question: 'Which is the best practice for protecting against malware?',
        options: ['Disable antivirus to improve performance', 'Keep software and OS updated with security patches', 'Click all pop-up warnings', 'Download from any website'],
        correctAnswer: 1,
        explanation: 'Keeping software updated ensures you have security patches that protect against known vulnerabilities.',
      },
      {
        question: 'What should you do if you receive a pop-up saying your computer is infected?',
        options: ['Click it immediately to fix the problem', 'Call the phone number shown', 'Close it and run a scan with your legitimate antivirus', 'Download the suggested software'],
        correctAnswer: 2,
        explanation: 'Fake security pop-ups often lead to malware or scams. Close them and verify with your actual antivirus software.',
      },
    ],
  },

  'cyber-laws-ethics': {
    id: 'cyber-laws-ethics',
    title: 'Cyber Laws & Ethics',
    description: 'Understanding legal boundaries and ethical behavior in cyberspace.',
    content: `
As our lives become increasingly digital, understanding the legal and ethical aspects of technology use is crucial. Cyber laws exist to protect individuals and organizations, while ethical guidelines help us make responsible decisions.

Key legal concepts:
- **Computer Fraud and Abuse Act (CFAA)**: US law prohibiting unauthorized access to computer systems
- **Data Protection Laws**: Regulations governing how personal data must be handled
- **Identity Theft Laws**: Laws against using someone else's personal information
- **Copyright and Intellectual Property**: Protection of creative works online
- **Privacy Laws**: Regulations protecting personal information

Ethical principles in cybersecurity:
- **Permission**: Always get authorization before accessing systems or data
- **Transparency**: Be honest about your actions and intentions
- **Responsibility**: Accept the consequences of your actions
- **Respect**: Honor the privacy and property of others
- **Do No Harm**: Avoid causing damage even if you have the capability
    `,
    keyTerms: [
      { term: 'Authorization', definition: 'Permission to access specific systems, data, or perform specific actions' },
      { term: 'Data Privacy', definition: 'The right of individuals to control how their personal information is collected and used' },
      { term: 'Ethical Hacking', definition: 'Security testing performed with explicit permission to improve security' },
      { term: 'Intellectual Property', definition: 'Creations of the mind protected by law including copyrights, patents, and trademarks' },
      { term: 'Responsible Disclosure', definition: 'Practice of reporting security vulnerabilities to vendors before public disclosure' },
    ],
    realLifeExample: `A security researcher discovers a vulnerability in a popular website that could expose user data. They face an ethical decision:

Unethical approach:
- Exploit the vulnerability to steal data
- Sell the vulnerability to criminals
- Publicly expose the vulnerability without warning

Ethical approach (Responsible Disclosure):
- Document the vulnerability thoroughly
- Contact the website's security team privately
- Give them reasonable time to fix the issue
- Coordinate public disclosure after a fix is available

This ethical approach protects users while still contributing to improved security for everyone.`,
    dosAndDonts: {
      dos: [
        'Get explicit permission before testing any systems',
        'Report vulnerabilities responsibly to the affected organization',
        'Respect copyright and licensing agreements',
        'Protect personal information you have access to',
        'Follow your organization\'s acceptable use policies',
      ],
      donts: [
        'Access systems or accounts without authorization',
        'Share, copy, or distribute copyrighted material illegally',
        'Use personal data in ways not permitted by law',
        'Perform security testing without explicit written permission',
        'Ignore ethical considerations even if something is technically possible',
      ],
    },
    quiz: [
      {
        question: 'What is required for hacking to be considered "ethical"?',
        options: ['Finding vulnerabilities', 'Explicit permission from the system owner', 'Not causing damage', 'Being a certified professional'],
        correctAnswer: 1,
        explanation: 'Ethical hacking requires explicit authorization from the system owner. Without permission, the same actions would be illegal.',
      },
      {
        question: 'What is responsible disclosure?',
        options: ['Posting vulnerabilities on social media', 'Reporting vulnerabilities privately to vendors before public disclosure', 'Selling vulnerabilities', 'Ignoring vulnerabilities'],
        correctAnswer: 1,
        explanation: 'Responsible disclosure means reporting security issues privately to give vendors time to fix them before public disclosure.',
      },
      {
        question: 'Why are data protection laws important?',
        options: ['They slow down technology', 'They protect individuals\' personal information from misuse', 'They only apply to governments', 'They are optional guidelines'],
        correctAnswer: 1,
        explanation: 'Data protection laws ensure organizations handle personal information responsibly and protect individuals from privacy violations.',
      },
      {
        question: 'What makes an action unethical even if it is technically possible?',
        options: ['If it requires advanced skills', 'If it causes harm or violates rights without permission', 'If it affects a large company', 'If it\'s done anonymously'],
        correctAnswer: 1,
        explanation: 'Technical capability does not equal ethical right. Actions are unethical if they cause harm, violate privacy, or lack proper authorization.',
      },
      {
        question: 'What should you do before performing security testing on a system?',
        options: ['Just document your findings', 'Get explicit written permission from the owner', 'Make sure no data is stolen', 'Inform law enforcement'],
        correctAnswer: 1,
        explanation: 'Written permission from the system owner is essential before any security testing to make it legal and ethical.',
      },
    ],
  },

  'ethical-hacking': {
    id: 'ethical-hacking',
    title: 'Ethical Hacking Basics',
    description: 'Introduction to legal and responsible security testing practices.',
    content: `
Ethical hacking, also known as penetration testing or security testing, is the practice of legally and systematically testing systems to identify security vulnerabilities. Ethical hackers use the same techniques as malicious hackers, but with permission and to improve security rather than cause harm.

Important: Ethical hacking ALWAYS requires explicit written permission from the system owner. Testing without authorization is illegal, regardless of intentions.

The ethical hacking process typically includes:
- **Planning and Reconnaissance**: Understanding the scope and gathering information
- **Scanning**: Identifying open ports, services, and potential vulnerabilities
- **Vulnerability Assessment**: Analyzing weaknesses in systems and applications
- **Exploitation**: Testing whether vulnerabilities can actually be exploited
- **Reporting**: Documenting findings and recommending fixes

Career paths include:
- Penetration Tester
- Security Analyst
- Security Consultant
- Vulnerability Researcher
- Bug Bounty Hunter
    `,
    keyTerms: [
      { term: 'Penetration Testing', definition: 'Authorized attempt to test a system\'s security by attempting to exploit vulnerabilities' },
      { term: 'White Hat Hacker', definition: 'Security professional who performs hacking ethically and legally' },
      { term: 'Bug Bounty', definition: 'Reward program for finding and reporting security vulnerabilities' },
      { term: 'Scope', definition: 'The defined boundaries and rules for a security testing engagement' },
      { term: 'Rules of Engagement', definition: 'Documented rules that define what is allowed during testing' },
    ],
    realLifeExample: `A penetration tester is hired by a company to test their web application security. Here's how they work ethically:

1. **Scope Agreement**: They sign a contract defining exactly what they can and cannot test, timeframes, and reporting requirements.

2. **Testing**: Using tools like port scanners and vulnerability scanners, they identify potential weaknesses.

3. **Documentation**: Every action is logged. Every finding is documented with evidence.

4. **Reporting**: They provide a detailed report including:
   - Executive summary for management
   - Technical details for IT teams
   - Risk ratings for each finding
   - Recommendations for fixing issues

5. **Retesting**: After fixes are implemented, they verify the vulnerabilities are resolved.

All work is done with permission, documented thoroughly, and aimed at improving the company's security posture.`,
    dosAndDonts: {
      dos: [
        'Get explicit written permission before testing',
        'Define clear scope and rules of engagement',
        'Document all activities and findings thoroughly',
        'Report findings responsibly to improve security',
        'Stay within legal boundaries at all times',
      ],
      donts: [
        'Test systems without authorization',
        'Expand scope beyond what was agreed upon',
        'Share findings publicly without permission',
        'Use findings for personal gain or to cause harm',
        'Assume past permission covers future testing',
      ],
    },
    quiz: [
      {
        question: 'What is the primary requirement for hacking to be considered "ethical"?',
        options: ['Being a certified professional', 'Having good intentions', 'Explicit written permission from the owner', 'Not causing any damage'],
        correctAnswer: 2,
        explanation: 'Written authorization from the system owner is the foundation of ethical hacking. Without it, the same actions are illegal.',
      },
      {
        question: 'What is a bug bounty program?',
        options: ['A program to eliminate bugs in code', 'A reward for finding and responsibly reporting vulnerabilities', 'A hacking certification', 'A government enforcement program'],
        correctAnswer: 1,
        explanation: 'Bug bounty programs reward security researchers who find and responsibly report vulnerabilities in organizations\' systems.',
      },
      {
        question: 'Why is defining scope important in ethical hacking?',
        options: ['It makes testing faster', 'It establishes legal boundaries and prevents unauthorized testing', 'It\'s only needed for large companies', 'It\'s a government requirement'],
        correctAnswer: 1,
        explanation: 'Scope defines what systems and techniques are authorized, protecting both the tester and organization from legal issues.',
      },
      {
        question: 'What should an ethical hacker do after finding a vulnerability?',
        options: ['Post it on social media', 'Document it and report it to the client', 'Fix it immediately', 'Sell the information'],
        correctAnswer: 1,
        explanation: 'Ethical hackers document findings thoroughly and report them to the client through established channels.',
      },
      {
        question: 'Which career path involves legal security testing?',
        options: ['Black hat hacker', 'Penetration Tester', 'Scam developer', 'Malware creator'],
        correctAnswer: 1,
        explanation: 'Penetration testers are security professionals who perform authorized security testing to identify vulnerabilities.',
      },
    ],
  },
};

export const getLessonById = (id: string): Lesson | undefined => {
  return lessons[id];
};

export const getNextLesson = (currentId: string): { id: string; title: string } | null => {
  const moduleIndex = modules.findIndex(m => m.lessonId === currentId);
  if (moduleIndex === -1 || moduleIndex >= modules.length - 1) return null;
  return {
    id: modules[moduleIndex + 1].lessonId,
    title: modules[moduleIndex + 1].title,
  };
};
