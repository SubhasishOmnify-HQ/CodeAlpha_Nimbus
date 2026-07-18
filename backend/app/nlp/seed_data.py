"""
Sample FAQ dataset for 'Nimbus' — a fictional cloud storage product.
Used to seed the database on first run so the app has content to
demo immediately (python seed.py, or auto-seeded on startup if empty).
"""

FAQ_SEED_DATA = [
    # Account
    {
        "category": "Account",
        "question": "How do I create a Nimbus account?",
        "answer": "Go to the sign-up page, enter your email and a password, then verify your email address using the link we send you. Your account is ready as soon as it's verified.",
    },
    {
        "category": "Account",
        "question": "How can I reset my password?",
        "answer": "Click 'Forgot password' on the login screen, enter your account email, and follow the reset link we send you. The link expires after 30 minutes for security.",
    },
    {
        "category": "Account",
        "question": "How do I change my email address?",
        "answer": "Open Settings > Account > Email, enter the new address, and confirm it via the verification email. Your old email stays active until the new one is verified.",
    },
    {
        "category": "Account",
        "question": "Can I delete my account permanently?",
        "answer": "Yes. Go to Settings > Account > Delete Account. This permanently removes all your files after a 14-day grace period, during which you can cancel the deletion.",
    },
    {
        "category": "Account",
        "question": "How do I enable two-factor authentication?",
        "answer": "Go to Settings > Security > Two-Factor Authentication and scan the QR code with an authenticator app like Google Authenticator or Authy, then enter the 6-digit code to confirm.",
    },
    # Billing
    {
        "category": "Billing",
        "question": "What payment methods do you accept?",
        "answer": "We accept all major credit and debit cards, as well as PayPal. Annual plans can also be paid via bank transfer for business accounts.",
    },
    {
        "category": "Billing",
        "question": "How do I upgrade my storage plan?",
        "answer": "Go to Settings > Billing > Change Plan, pick the plan that fits your needs, and confirm. The new storage limit applies immediately and you're only charged the prorated difference.",
    },
    {
        "category": "Billing",
        "question": "How do I cancel my subscription?",
        "answer": "Go to Settings > Billing > Cancel Subscription. You'll keep your paid features until the end of the current billing period, then your account reverts to the free plan.",
    },
    {
        "category": "Billing",
        "question": "Can I get a refund?",
        "answer": "Refunds are available within 14 days of purchase for annual plans. Contact support with your order ID and we'll process it within 5 business days.",
    },
    {
        "category": "Billing",
        "question": "Where can I find my invoices?",
        "answer": "All invoices are available under Settings > Billing > Invoice History, where you can view or download each one as a PDF.",
    },
    {
        "category": "Billing",
        "question": "Do you offer student or nonprofit discounts?",
        "answer": "Yes, students get 50% off with a verified .edu email, and registered nonprofits can apply for a discount through our Nimbus for Good program.",
    },
    # Storage & Sync
    {
        "category": "Storage & Sync",
        "question": "How much storage do I get on the free plan?",
        "answer": "The free plan includes 5 GB of storage. Paid plans start at 100 GB and scale up to 2 TB for individual accounts.",
    },
    {
        "category": "Storage & Sync",
        "question": "Why is my file not syncing?",
        "answer": "Sync issues are usually caused by a lost internet connection, a paused sync client, or the file exceeding the size limit. Check the sync icon in your system tray, then try File > Force Sync.",
    },
    {
        "category": "Storage & Sync",
        "question": "What is the maximum file size I can upload?",
        "answer": "Individual files can be up to 50 GB on paid plans and 5 GB on the free plan. Larger files should be split or compressed before uploading.",
    },
    {
        "category": "Storage & Sync",
        "question": "Can I access my files offline?",
        "answer": "Yes, mark any file or folder as 'Available offline' in the desktop or mobile app to keep a local copy that syncs automatically when you're back online.",
    },
    {
        "category": "Storage & Sync",
        "question": "How do I recover a deleted file?",
        "answer": "Deleted files go to Trash and are recoverable for 30 days. Open Trash from the sidebar, select the file, and click Restore.",
    },
    {
        "category": "Storage & Sync",
        "question": "Does Nimbus keep previous versions of my files?",
        "answer": "Yes, version history keeps up to 30 days of past versions on paid plans (7 days on free). Right-click any file and choose 'Version History' to restore an earlier version.",
    },
    # Sharing & Collaboration
    {
        "category": "Sharing & Collaboration",
        "question": "How do I share a file with someone?",
        "answer": "Right-click the file, choose Share, then enter the recipient's email or generate a shareable link. You can set the link to view-only or allow editing.",
    },
    {
        "category": "Sharing & Collaboration",
        "question": "Can I set an expiration date on a shared link?",
        "answer": "Yes, when creating a share link, open Link Settings and choose an expiration date, after which the link stops working automatically.",
    },
    {
        "category": "Sharing & Collaboration",
        "question": "How do I password-protect a shared folder?",
        "answer": "When sharing a folder, toggle 'Require password' in Link Settings and set a password. Anyone with the link will need it to access the folder.",
    },
    {
        "category": "Sharing & Collaboration",
        "question": "Can multiple people edit the same document at once?",
        "answer": "Yes, Nimbus Docs supports real-time collaborative editing, so multiple people can edit the same document simultaneously and see each other's cursors.",
    },
    {
        "category": "Sharing & Collaboration",
        "question": "How do I remove someone's access to a shared file?",
        "answer": "Open the file's Share settings, find the person under 'People with access', and click Remove. Their access is revoked immediately.",
    },
    # Security
    {
        "category": "Security",
        "question": "Is my data encrypted?",
        "answer": "Yes, all files are encrypted in transit using TLS and at rest using AES-256 encryption on our servers.",
    },
    {
        "category": "Security",
        "question": "What happens if I lose my phone with two-factor authentication set up?",
        "answer": "Use one of the backup codes generated when you enabled 2FA to log in, then set up 2FA again on your new device. If you don't have backup codes, contact support to verify your identity.",
    },
    {
        "category": "Security",
        "question": "Can I see which devices are logged into my account?",
        "answer": "Yes, go to Settings > Security > Active Sessions to see every device currently logged in, along with the option to remotely log any of them out.",
    },
    {
        "category": "Security",
        "question": "Does Nimbus scan uploaded files for malware?",
        "answer": "Yes, every uploaded file is automatically scanned for known malware signatures before it becomes available for sharing.",
    },
    # Troubleshooting
    {
        "category": "Troubleshooting",
        "question": "The app is stuck loading, what should I do?",
        "answer": "Try refreshing the page or restarting the app. If that doesn't help, clear the app cache in Settings > Advanced > Clear Cache, or reinstall the latest version.",
    },
    {
        "category": "Troubleshooting",
        "question": "Why can't I upload files?",
        "answer": "This is usually caused by running out of storage space, a weak internet connection, or a file type that's blocked by your organization's policy. Check your storage usage first under Settings > Storage.",
    },
    {
        "category": "Troubleshooting",
        "question": "I'm getting a 'sync conflict' error, what does that mean?",
        "answer": "A sync conflict happens when the same file was edited on two devices while offline. Nimbus keeps both versions, appending '(conflicted copy)' to one, so you can compare and merge manually.",
    },
    {
        "category": "Troubleshooting",
        "question": "How do I contact customer support?",
        "answer": "Click the Help icon in the bottom-right corner of the app to start a live chat, or email support@nimbus.example — we typically reply within 24 hours.",
    },
]
